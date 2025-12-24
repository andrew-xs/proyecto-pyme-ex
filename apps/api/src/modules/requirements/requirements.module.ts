import { Module } from "@nestjs/common";
import { RequirementsController } from "./requirements.controller";
import { RequirementsService } from "./requirements.service";
import { PrismaModule } from "../../prisma/prisma.module";
import { CompaniesModule } from "../companies/companies.module";

@Module({
  imports: [PrismaModule, CompaniesModule],
  controllers: [RequirementsController],
  providers: [RequirementsService]
})
export class RequirementsModule {}
