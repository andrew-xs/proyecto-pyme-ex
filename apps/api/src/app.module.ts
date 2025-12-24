import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ScheduleModule } from "@nestjs/schedule";
import { PrismaModule } from "./prisma/prisma.module";
import { AuthModule } from "./modules/auth/auth.module";
import { CompaniesModule } from "./modules/companies/companies.module";
import { LocalsModule } from "./modules/locals/locals.module";
import { RequirementsModule } from "./modules/requirements/requirements.module";
import { DocumentsModule } from "./modules/documents/documents.module";
import { AuditModule } from "./modules/audit/audit.module";
import { ExportsModule } from "./modules/exports/exports.module";
import { AdminModule } from "./modules/admin/admin.module";
import { SchedulerModule } from "./modules/scheduler/scheduler.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    PrismaModule,
    AuthModule,
    CompaniesModule,
    LocalsModule,
    RequirementsModule,
    DocumentsModule,
    AuditModule,
    ExportsModule,
    AdminModule,
    SchedulerModule
  ]
})
export class AppModule {}
