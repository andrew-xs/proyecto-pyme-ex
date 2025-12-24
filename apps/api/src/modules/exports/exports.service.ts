import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CompaniesService } from "../companies/companies.service";

@Injectable()
export class ExportsService {
  constructor(private readonly prisma: PrismaService, private readonly companies: CompaniesService) {}

  async createInspection(userId: string, localId: string) {
    const company = await this.companies.getCompanyForUser(userId);
    const local = await this.prisma.local.findFirst({ where: { id: localId, companyId: company.id } });
    if (!local) throw new NotFoundException("LOCAL_NOT_FOUND");

    return this.prisma.exportFile.create({
      data: {
        localId,
        createdByUserId: userId,
        type: "INSPECTION_PDF",
        fileKey: `exports/${localId}/${Date.now()}.pdf`
      }
    });
  }

  async getDownload(userId: string, exportId: string) {
    const company = await this.companies.getCompanyForUser(userId);
    const exportFile = await this.prisma.exportFile.findFirst({
      where: { id: exportId, local: { companyId: company.id } }
    });

    if (!exportFile) throw new NotFoundException("EXPORT_NOT_FOUND");
    return { url: `/api/v1/exports/${exportFile.id}` };
  }
}
