// roles.guard.ts
/**
 * ยามด่านที่ 2: ตรวจว่า "role บนบัตรตรงกับป้ายหน้าประตูไหม"
 * ทำงานเมื่อ: ทุก request ต่อจาก JwtAuthGuard (ต้องเรียงต่อจากมันใน providers)
 * ทำอะไร: อ่านป้าย @Roles(...) เทียบกับ request.user.role
 * ไม่มีป้าย = ใครก็เข้าได้ / ผลเมื่อไม่ตรง: 403
 */

import { CanActivate, ExecutionContext, Injectable, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from './decorators';

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private reflector: Reflector) { }

    canActivate(context: ExecutionContext): boolean {
        const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);
        console.log("requiredRoles", requiredRoles)
        const request = context.switchToHttp().getRequest();
        const user = request.user;

        console.log('[3] RolesGuard | required:', requiredRoles, '| user role:', user?.role);

        if (!requiredRoles) return true; // ไม่มีป้าย = ใครก็เข้าได้

        const allowed = requiredRoles.includes(user?.role);
        console.log("Show Data allowed ======>>>>>> ", allowed);

        if (!allowed) {
            throw new ForbiddenException('Insufficient role');
        }

        return true;
    }
}