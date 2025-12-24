import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CompaniesService } from "../companies/companies.service";

@Injectable()
export class AuditService {
  constructor(private readonly prisma: PrismaService, private readonly companies: CompaniesService) {}

  async listForLocal(userId: string, localId: string) {
    const company = await this.companies.getCompanyForUser(userId);
    return this.prisma.auditEvent.findMany({
      where: { localId, companyId: company.id },
      orderBy: { createdAt: "desc" },
      take: 50
    });
  }
}
