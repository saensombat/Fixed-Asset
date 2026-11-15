# Auth & Roles (MulTasq backend)

อ่านไฟล์นี้ก่อนแก้โค้ดในโฟลเดอร์ `src/auth/`

## ภาพรวม 3 บรรทัด

1. ตอน login ระบบออก **บัตร** (JWT token) ที่มี `role` ติดอยู่
2. ทุก request ที่ไม่ใช่ `@Public()` ต้องแสดงบัตร ระบบอ่านบัตรแล้วสร้าง `request.user = { id, email, role }`
3. **ป้าย** `@Roles(...)` บน route ถูกเทียบกับ `request.user.role` ไม่ตรง = ปฏิเสธ

แนวทางที่เลือก: เช็ก role จากชื่อใน code (3 role ตายตัว) ยังไม่มีตาราง permission

## เส้นทางของ request

```
login:  controller -> service (ออกบัตร) -> ส่ง token กลับ client

อื่นๆ:  JwtAuthGuard  -> ติด @Public()? ผ่านเลย / ไม่ติด ไปข้อถัดไป
        JwtStrategy   -> ตรวจลายเซ็น+วันหมดอายุ (ไม่ผ่าน = 401)
                         validate() สร้าง request.user
        RolesGuard    -> เทียบ @Roles(...) กับ request.user.role (ไม่ตรง = 403)
        Controller    -> ทำงานจริง
```

ลำดับ guard มาจากลำดับของ `APP_GUARD` ใน `providers` ของ `auth.module.ts`
(`JwtAuthGuard` ต้องมาก่อน `RolesGuard` เพราะ `RolesGuard` ใช้ `request.user`)

## ไฟล์แต่ละตัว

| ไฟล์ | หน้าที่ | ทำงานเมื่อ |
|---|---|---|
| `auth.controller.ts` | รับ `POST /auth/login` ส่งต่อให้ service | ตอน login |
| `auth.service.ts` | ตรวจ email/สถานะ/รหัสผ่าน แล้วออก token ที่มี role | ตอน login |
| `jwt.strategy.ts` | อ่าน token สร้าง `request.user` | ทุก request ที่ไม่ public |
| `jwt-auth.guard.ts` | ยามด่านที่ 1 ตรวจว่ามีบัตรที่ใช้ได้ (ไม่ผ่าน = 401) | ทุก request |
| `roles.guard.ts` | ยามด่านที่ 2 เทียบ role กับป้าย (ไม่ตรง = 403) | ทุก request |
| `decorators.ts` | ที่เก็บป้าย `@Public()`, `@Roles(...)`, `@CurrentUser()` | ตอนเขียน route |
| `auth.module.ts` | ใบรายชื่อ: สิ่งที่ต้องสร้าง + ตั้ง guard ประจำทุก route (`APP_GUARD`) | ตอนเปิดแอป |

ไฟล์ที่เกี่ยวข้องนอกโฟลเดอร์: `prisma/schema.prisma`, `prisma/seed.ts` (role, asset status, user ทดสอบ), `.env` (`JWT_SECRET`, `DATABASE_URL`)

## Role และสิทธิ์

| Role | ทำได้ |
|---|---|
| SUPER_ADMIN | จัดการ user, role, asset, การมอบหมาย/คืน, ดูประวัติทั้งหมด |
| ADMIN | จัดการ asset, การมอบหมาย/คืน, ดูประวัติ |
| USER | ดู asset, ส่ง/ดู/ยกเลิกคำขอของตัวเอง, ดู asset ที่ได้รับมอบหมายและประวัติของตัวเอง |

## เมื่อต้องการ...

| ต้องการ | ทำยังไง |
|---|---|
| route ที่ต้อง login | ไม่ต้องทำอะไร (guard ครอบทั้งระบบอยู่แล้ว) |
| route ที่ไม่ต้อง login | ติด `@Public()` |
| จำกัดเฉพาะบาง role | ติด `@Roles('ADMIN', 'SUPER_ADMIN')` บน method หรือ controller |
| ใช้ข้อมูล user ที่ login | `@CurrentUser() user` ใน parameter ของ controller |
| ข้อมูลแบบ `_own` ของ USER | filter ใน service ด้วย `where: { userId: user.id }` (guard เช็กได้แค่ role ไม่เช็กเจ้าของข้อมูล) |
| เพิ่ม guard หรือ strategy ใหม่ | ใส่ใน `providers` ของ `auth.module.ts` (ลำดับมีผล) |

## ความหมายของ status

| Status | แปลว่า |
|---|---|
| 401 | ระบบไม่รู้ว่าคุณคือใคร (ไม่มี token, token เสีย, หมดอายุ) |
| 403 | รู้ว่าคุณคือใคร แต่ role ไม่มีสิทธิ์ |
| 500 | โค้ดมีปัญหา ดู error ใน terminal |

## ทดสอบใน Postman

- login: `POST /auth/login` (Body raw JSON `{ "email": "...", "password": "..." }`)
- user ทดสอบ: SUPER_ADMIN (อีเมลจาก `.env`), `admin@example.com`, `user@example.com` ดูรหัสผ่านใน `prisma/seed.ts` และ `.env`
- ใส่ token: Authorization > Bearer Token > `{{token}}`
- เช็ก role ใน token: วางที่ jwt.io ดูช่อง Payload

ผลที่ควรได้เมื่อ `RolesGuard` ทำงานแล้ว (เช่น route ของ asset):

| route | SUPER_ADMIN | ADMIN | USER |
|---|---|---|---|
| GET (ดู) | 200 | 200 | 200 |
| POST / แก้ / ลบ | 2xx | 2xx | 403 |

## ข้อควรระวัง

- JWT ไม่ได้เข้ารหัส ใครก็ถอดอ่านได้ อย่าใส่ password หรือความลับใน payload
- `JWT_SECRET` ต้องเป็นค่าเดียวกันตอนเซ็น (`JwtModule`) และตอนตรวจ (`JwtStrategy`)
- access token หมดอายุใน 15 นาที (`expiresIn` ใน `auth.module.ts`) ให้ login ใหม่
- ห้าม `console.log` token, password, หรือ secret
- user ทดสอบใน seed มีรหัสผ่านเดาง่าย ห้ามสร้างบน production

## สถานะงาน (อัปเดตเองเมื่อทำเสร็จ)

- [x] schema + seed (role 3 ตัว, asset status, user ทดสอบ)
- [x] login ออก token ที่มี role
- [x] `JwtStrategy`, `JwtAuthGuard`, `@Public()`
- [x] ทดสอบ: ทุก role login ได้
- [ ] `roles.guard.ts`: ท่อน 2 (หยิบ `request.user`) และท่อน 3 (เทียบกับป้าย)
- [ ] ลงทะเบียน `RolesGuard` ต่อจาก `JwtAuthGuard` ใน `auth.module.ts`
- [ ] ใส่ `@Roles(...)` ใน controller ของ asset และ user
- [ ] filter ข้อมูล `_own` สำหรับ USER ใน service
- [ ] ทดสอบ 403 ด้วยทั้ง 3 role
- [ ] ลบ `console.log` ที่ใช้ debug
