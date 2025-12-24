import { Body, Controller, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiBody, ApiTags } from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { AdminGuard } from "./admin.guard";
import { AdminService } from "./admin.service";

class TemplateDto {
  code!: string;
  title!: string;
  description!: string;
  module!: string;
  applicableProfiles!: string[];
  comunaId?: string | null;
  reminderDays?: number[];
  isActive?: boolean;
}

@Controller("admin")
@UseGuards(JwtAuthGuard, AdminGuard)
@ApiBearerAuth()
@ApiTags("admin")
export class AdminController {
  constructor(private readonly admin: AdminService) {}

  @Post("templates")
  @ApiBody({ type: TemplateDto })
  create(@Body() body: TemplateDto) {
    return this.admin.createTemplate(body);
  }

  @Get("templates")
  list() {
    return this.admin.listTemplates();
  }

  @Patch("templates/:id")
  @ApiBody({ type: TemplateDto })
  update(@Param("id") id: string, @Body() body: TemplateDto) {
    return this.admin.updateTemplate(id, body);
  }
}
