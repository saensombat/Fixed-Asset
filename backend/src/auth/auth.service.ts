// auth.service.ts
/**
 * ออกบัตร (token) ตอน login
 * ทำงานเมื่อ: ถูกเรียกจาก auth.controller.ts
 * ทำอะไร: หา user → เช็กสถานะ + รหัสผ่าน → ใส่ { sub, email, role } ลง token
 * จำ: เป็นที่เดียวที่ไปถามฐานข้อมูลเรื่อง role
 */

import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { PrismaService } from "prisma/prisma.service";
import { UserStatus } from "src/generated/prisma/enums";
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private readonly prismaService: PrismaService,
        private readonly jwt: JwtService
    ) { }

    async login(email: string, password: string) {

        // 1. ไปหา user ในฐานข้อมูลด้วยอีเมล (และดึงข้อมูล role ติดมาด้วย)
        const user = await this.prismaService.tb_user.findUnique({
            where: { email },
            include: { role: true } //หลังจาก where ให้ทำการดึง role มาด้วย
        });

        // 2. ตรวจ 3 อย่าง ถ้าข้อไหนไม่ผ่าน ปฏิเสธทันที
        if (!user?.email || // ไม่เจออีเมลนี้
            user.status !== UserStatus.ACTIVE || // บัญชีถูกปิด
            !(await bcrypt.compare(password, user.password)) // รหัสผ่านไม่ตรง
        ) {
            throw new UnauthorizedException('Invalid credentials');
        }

        // 3. ผ่านหมด → พิมพ์ข้อมูลลงการ์ด แล้วเซ็นชื่อ
        const payload = { sub: user.id, email: user.email, role: user.role.name };
        console.log("Payload : ", payload);
        return { access_token: await this.jwt.signAsync(payload) };
    }
}