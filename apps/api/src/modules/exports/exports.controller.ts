import { Controller, Get, Param, Post, Req, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { ExportsService } from "./exports.service";

@Controller()
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
@ApiTags("exports")
export class ExportsController {
  constructor(private readonly exportsService: ExportsService) {}

  @Post("locals/:id/export/inspection-pdf")
  create(@Req() req: any, @Param("id") localId: string) {
    return this.exportsService.createInspection(req.user.userId, localId);
  }

  @Get("exports/:id/download")
  download(@Req() req: any, @Param("id") exportId: string) {
    return this.exportsService.getDownload(req.user.userId, exportId);
  }
}
