import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CompaniesService } from "../companies/companies.service";

@Injectable()
export class DocumentsService {
  constructor(private readonly prisma: PrismaService, private readonly companies: CompaniesService) {}

  async create(userId: string, localId: string, body: any) {
    const company = await this.companies.getCompanyForUser(userId);
    const local = await this.prisma.local.findFirst({ where: { id: localId, companyId: company.id } });
    if (!local) throw new NotFoundException("LOCAL_NOT_FOUND");

    return this.prisma.document.create({
      data: {
        localId,
        uploadedByUserId: userId,
        type: body.type,
        fileKey: body.fileKey,
        fileName: body.fileName,
        mimeType: body.mimeType,
        sizeBytes: body.sizeBytes,
        issueDate: body.issueDate || null,
        expiryDate: body.expiryDate || null,
        isCurrent: body.isCurrent ?? true
      }
    });
  }

  async get(userId: string, documentId: string) {
    const company = await this.companies.getCompanyForUser(userId);
    const doc = await this.prisma.document.findFirst({
      where: { id: documentId, local: { companyId: company.id } }
    });

    if (!doc) throw new NotFoundException("DOCUMENT_NOT_FOUND");
    return doc;
  }

  async update(userId: string, documentId: string, body: any) {
    const doc = await this.get(userId, documentId);
    return this.prisma.document.update({
      where: { id: doc.id },
      data: {
        type: body.type ?? doc.type,
        issueDate: body.issueDate ?? doc.issueDate,
        expiryDate: body.expiryDate ?? doc.expiryDate,
        isCurrent: body.isCurrent ?? doc.isCurrent
      }
    });
  }

  async remove(userId: string, documentId: string) {
    const doc = await this.get(userId, documentId);
    await this.prisma.document.delete({ where: { id: doc.id } });
    return { ok: true };
  }

  async getDownloadUrl(userId: string, documentId: string) {
    const doc = await this.get(userId, documentId);
    return { url: `/api/v1/documents/${doc.id}` };
  }
}
