import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    const email = req.user?.email;
    const list = (process.env.ADMIN_EMAILS || "").split(",").map((e) => e.trim());
    return !!email && list.includes(email);
  }
}
