import { Body, Controller, Get, Param, Patch, Post, Req, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiBody, ApiTags } from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { LocalsService } from "./locals.service";

class OnboardingAnswersDto {
  hasLocal!: boolean;
  attendsPublic!: boolean;
  hasFood!: boolean;
  hasTransport!: boolean;
  vehicleIsPrimary!: boolean;
  hasWorksOrChange!: boolean;
}

class CreateLocalDto {
  name!: string;
  address!: string;
  comunaId!: string;
  onboardingAnswers!: OnboardingAnswersDto;
}

class UpdateLocalDto {
  name?: string;
  address?: string;
}

@Controller("locals")
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
@ApiTags("locals")
export class LocalsController {
  constructor(private readonly localsService: LocalsService) {}

  @Post()
  @ApiBody({ type: CreateLocalDto })
  create(@Req() req: any, @Body() body: CreateLocalDto) {
    return this.localsService.createLocal(req.user.userId, body);
  }

  @Get()
  list(@Req() req: any) {
    return this.localsService.listLocals(req.user.userId);
  }

  @Get(":id")
  get(@Req() req: any, @Param("id") id: string) {
    return this.localsService.getLocal(req.user.userId, id);
  }

  @Patch(":id")
  @ApiBody({ type: UpdateLocalDto })
  update(@Req() req: any, @Param("id") id: string, @Body() body: UpdateLocalDto) {
    return this.localsService.updateLocal(req.user.userId, id, body);
  }

  @Post(":id/regenerate-checklist")
  regenerate(@Req() req: any, @Param("id") id: string) {
    return this.localsService.regenerateChecklist(req.user.userId, id);
  }
}
