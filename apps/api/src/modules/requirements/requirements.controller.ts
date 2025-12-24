import { Body, Controller, Get, Param, Patch, Req, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiBody, ApiTags } from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { RequirementsService } from "./requirements.service";

class UpdateRequirementDto {
  status?: string;
  assigneeId?: string;
  notes?: string;
  dueDate?: string;
  priority?: string;
}

@Controller()
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
@ApiTags("requirements")
export class RequirementsController {
  constructor(private readonly requirements: RequirementsService) {}

  @Get("locals/:id/requirements")
  list(@Req() req: any, @Param("id") localId: string) {
    return this.requirements.listForLocal(req.user.userId, localId);
  }

  @Patch("requirements/:id")
  @ApiBody({ type: UpdateRequirementDto })
  update(@Req() req: any, @Param("id") id: string, @Body() body: UpdateRequirementDto) {
    return this.requirements.updateInstance(req.user.userId, id, body);
  }
}
