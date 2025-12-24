import { Module } from "@nestjs/common";
import { AuditController } from "./audit.controller";
import { AuditService } from "./audit.service";
import { PrismaModule } from "../../prisma/prisma.module";
import { CompaniesModule } from "../companies/companies.module";

@Module({
  imports: [PrismaModule, CompaniesModule],
  controllers: [AuditController],
  providers: [AuditService]
})
export class AuditModule {}
