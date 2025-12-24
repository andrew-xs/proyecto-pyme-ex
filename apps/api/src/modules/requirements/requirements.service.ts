import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CompaniesService } from "../companies/companies.service";

@Injectable()
export class RequirementsService {
  constructor(private readonly prisma: PrismaService, private readonly companies: CompaniesService) {}

  async listForLocal(userId: string, localId: string) {
    const company = await this.companies.getCompanyForUser(userId);
    return this.prisma.requirementInstance.findMany({
      where: { localId, local: { companyId: company.id } },
      include: { template: true }
    });
  }

  async updateInstance(userId: string, instanceId: string, body: any) {
    const company = await this.companies.getCompanyForUser(userId);
    const instance = await this.prisma.requirementInstance.findFirst({
      where: { id: instanceId, local: { companyId: company.id } }
    });

    if (!instance) throw new NotFoundException("REQUIREMENT_NOT_FOUND");

    return this.prisma.requirementInstance.update({
      where: { id: instance.id },
      data: {
        status: body.status ?? instance.status,
        priority: body.priority ?? instance.priority,
        dueDate: body.dueDate ?? instance.dueDate,
        assigneeUserId: body.assigneeId ?? instance.assigneeUserId,
        notes: body.notes ?? instance.notes
      }
    });
  }
}
