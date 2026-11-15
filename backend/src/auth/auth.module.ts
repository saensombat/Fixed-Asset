// auth.module.ts
/**
 * ใบรายชื่อของ auth: บอก NestJS ว่าต้องสร้างอะไรบ้าง
 * APP_GUARD = ตั้งยามประจำ "ทุกประตู" (ลำดับในรายการ = ลำดับการตรวจ)
 * ถ้าเพิ่ม guard/strategy ใหม่ ต้องมาใส่ที่นี่ด้วย ไม่งั้นไม่ถูกสร้าง
 */

import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { JwtStrategy } from "./jwt.strategy";
import { JwtAuthGuard } from "./jwt-auth.guard";
import { RolesGuard } from "./roles.guard";

@Module({
    imports: [PassportModule, JwtModule.register({
        secret: process.env.JWT_SECRET,
        signOptions: { expiresIn: '15m' },
    }),
    ],
    controllers: [AuthController],
    providers: [AuthService, JwtStrategy,
        { provide: APP_GUARD, useClass: JwtAuthGuard },
        { provide: APP_GUARD, useClass: RolesGuard },
    ],
})
export class AuthModule { }