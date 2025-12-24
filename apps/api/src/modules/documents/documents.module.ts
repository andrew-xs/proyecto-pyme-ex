import { Module } from "@nestjs/common";
import { DocumentsController } from "./documents.controller";
import { DocumentsService } from "./documents.service";
import { PrismaModule } from "../../prisma/prisma.module";
import { CompaniesModule } from "../companies/companies.module";

@Module({
  imports: [PrismaModule, CompaniesModule],
  controllers: [DocumentsController],
  providers: [DocumentsService]
})
export class DocumentsModule {}
