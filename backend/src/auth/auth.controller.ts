// auth.controller.ts
/**
 * ประตูรับ request ของ /auth
 * ทำงานเมื่อ: POST /auth/login
 * ทำอะไร: รับ email+password แล้วส่งต่อให้ auth.service.ts
 * หมายเหตุ: ติด @Public() เพราะคนที่ยังไม่ login ต้องเข้าได้
 */

import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { Public } from "./decorators";

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Public()
    @Post('login')
    login(@Body() body: { email: string; password: string }) {
        return this.authService.login(body.email, body.password);
    }
}