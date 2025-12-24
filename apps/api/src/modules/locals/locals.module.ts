import { Module } from "@nestjs/common";
import { LocalsController } from "./locals.controller";
import { LocalsService } from "./locals.service";
import { PrismaModule } from "../../prisma/prisma.module";
import { CompaniesModule } from "../companies/companies.module";

@Module({
  imports: [PrismaModule, CompaniesModule],
  controllers: [LocalsController],
  providers: [LocalsService]
})
export class LocalsModule {}
