import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  createTemplate(body: any) {
    return this.prisma.requirementTemplate.create({
      data: {
        code: body.code,
        title: body.title,
        description: body.description,
        module: body.module,
        applicableProfiles: body.applicableProfiles,
        comunaId: body.comunaId || null,
        reminderDays: body.reminderDays || [30, 7, 1, 0],
        isActive: body.isActive ?? true
      }
    });
  }

  listTemplates() {
    return this.prisma.requirementTemplate.findMany({ orderBy: { createdAt: "desc" } });
  }

  updateTemplate(id: string, body: any) {
    return this.prisma.requirementTemplate.update({
      where: { id },
      data: {
        title: body.title,
        description: body.description,
        module: body.module,
        applicableProfiles: body.applicableProfiles,
        comunaId: body.comunaId,
        reminderDays: body.reminderDays,
        isActive: body.isActive
      }
    });
  }
}
