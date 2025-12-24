import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class CompaniesService {
  constructor(private readonly prisma: PrismaService) {}

  async createCompany(userId: string, name: string, rut: string | null) {
    const company = await this.prisma.company.create({
      data: { name, rut }
    });

    await this.prisma.companyMember.create({
      data: { companyId: company.id, userId, role: "OWNER" }
    });

    return company;
  }

  async getCompanyForUser(userId: string) {
    const membership = await this.prisma.companyMember.findFirst({
      where: { userId },
      include: { company: true }
    });

    if (!membership) throw new NotFoundException("NO_COMPANY");
    return membership.company;
  }

  async updateCompany(userId: string, data: { name?: string; rut?: string | null }) {
    const company = await this.getCompanyForUser(userId);
    return this.prisma.company.update({
      where: { id: company.id },
      data: { name: data.name ?? company.name, rut: data.rut ?? company.rut }
    });
  }

  async listMembers(userId: string) {
    const company = await this.getCompanyForUser(userId);
    return this.prisma.companyMember.findMany({
      where: { companyId: company.id },
      include: { user: true }
    });
  }
}
