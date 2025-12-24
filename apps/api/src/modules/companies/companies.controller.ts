import { Body, Controller, Get, Patch, Post, Req, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiBody, ApiTags } from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { CompaniesService } from "./companies.service";

class CreateCompanyDto {
  name!: string;
  rut?: string;
}

class UpdateCompanyDto {
  name?: string;
  rut?: string | null;
}

@Controller("companies")
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
@ApiTags("companies")
export class CompaniesController {
  constructor(private readonly companiesService: CompaniesService) {}

  @Post()
  @ApiBody({ type: CreateCompanyDto })
  create(@Req() req: any, @Body() body: CreateCompanyDto) {
    return this.companiesService.createCompany(req.user.userId, body.name, body.rut || null);
  }

  @Get("me")
  getMe(@Req() req: any) {
    return this.companiesService.getCompanyForUser(req.user.userId);
  }

  @Patch("me")
  @ApiBody({ type: UpdateCompanyDto })
  update(@Req() req: any, @Body() body: UpdateCompanyDto) {
    return this.companiesService.updateCompany(req.user.userId, body);
  }

  @Get("me/users")
  listUsers(@Req() req: any) {
    return this.companiesService.listMembers(req.user.userId);
  }
}
