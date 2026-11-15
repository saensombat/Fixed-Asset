// decorators.ts
/**
 * ที่เก็บ "ป้าย" ที่แปะบน route
 * @Public()       = route นี้ไม่ต้อง login
 * @Roles('ADMIN') = route นี้เฉพาะ role ที่ระบุ
 * @CurrentUser()  = ดึง request.user มาใช้ใน controller
 * จำ: ป้ายไม่ทำอะไรเอง ต้องมี guard ไปอ่านถึงจะมีผล
 */

import { SetMetadata, createParamDecorator, ExecutionContext } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);

export const ROLES_KEY = 'roles';
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);

export const CurrentUser = createParamDecorator(
  (_: unknown, ctx: ExecutionContext) => ctx.switchToHttp().getRequest().user,
);