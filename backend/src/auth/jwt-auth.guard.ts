// jwt-auth.guard.ts
/**
 * ยามด่านที่ 1: ตรวจว่า "มีบัตรที่ใช้ได้ไหม"
 * ทำงานเมื่อ: ทุก request (ลงทะเบียนเป็น APP_GUARD ใน auth.module.ts)
 * ทำอะไร: route ติด @Public() → ผ่านเลย / ไม่ติด → ส่งให้ jwt.strategy.ts ตรวจ
 * ผลเมื่อไม่ผ่าน: 401
 */

import { ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthGuard } from '@nestjs/passport';
import { IS_PUBLIC_KEY } from './decorators';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private reflector: Reflector) {
    super();
  }

  canActivate(context: ExecutionContext) {

    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);


    console.log('[1] JwtAuthGuard | route:', context.getHandler().name, '| public:', !!isPublic);

    
    if (isPublic) return true;       // route ติด @Public() → ปล่อยผ่านเลย
    return super.canActivate(context); // route อื่น → ไปตรวจ token ตามปกติ
  }
}