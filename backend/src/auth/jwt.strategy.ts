// jwt.strategy.ts
/**
 * อ่านบัตร (token) ที่มากับ request
 * ทำงานเมื่อ: ทุก request ที่ไม่ใช่ @Public() (JwtAuthGuard เป็นคนเรียก)
 * ทำอะไร: passport-jwt ตรวจลายเซ็น → validate() สร้าง request.user = { id, email, role }
 * จำ: ถ้า validate() ไม่ return role, RolesGuard จะ 403 ทุกครั้ง
 */

import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from 'passport-jwt';
import 'dotenv/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy){
    constructor()
    {
        const secret =process.env.JWT_SECRET;
        if(!secret) throw new Error('JWT_SECRET is not set');

        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: secret,
        });
    };

    async validate(payload: { sub: number; email: string; role: string; }){

        console.log('[2] JwtStrategy.validate | role:', payload.role);
        
        return { id: payload.sub, email: payload.email, role: payload.role };
    };
    

};