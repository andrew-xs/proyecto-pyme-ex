import { Controller, Get, Param, Req, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { AuditService } from "./audit.service";

@Controller()
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
@ApiTags("audit")
export class AuditController {
  constructor(private readonly audit: AuditService) {}

  @Get("locals/:id/audit")
  list(@Req() req: any, @Param("id") localId: string) {
    return this.audit.listForLocal(req.user.userId, localId);
  }
}
