import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CompaniesService } from "../companies/companies.service";

type Profile = "P1" | "P2" | "P3" | "P4";
type ModuleKey = "BASE" | "DOM" | "SANITARIO" | "TRANSPORTE";

type OnboardingAnswers = {
  hasLocal: boolean;
  attendsPublic: boolean;
  hasFood: boolean;
  hasTransport: boolean;
  vehicleIsPrimary: boolean;
  hasWorksOrChange: boolean;
};

@Injectable()
export class LocalsService {
  constructor(private readonly prisma: PrismaService, private readonly companies: CompaniesService) {}

  async createLocal(userId: string, body: any) {
    const company = await this.companies.getCompanyForUser(userId);
    const answers: OnboardingAnswers = body.onboardingAnswers;
    const comunaId = body.comunaId;

    const classification = this.classify(answers);

    const local = await this.prisma.local.create({
      data: {
        companyId: company.id,
        name: body.name,
        address: body.address,
        comunaId,
        profile: classification.profile,
        modules: classification.modules
      }
    });

    await this.generateChecklist(local.id, classification.profile, classification.modules, comunaId);

    return local;
  }

  async listLocals(userId: string) {
    const company = await this.companies.getCompanyForUser(userId);
    return this.prisma.local.findMany({ where: { companyId: company.id } });
  }

  async getLocal(userId: string, localId: string) {
    const company = await this.companies.getCompanyForUser(userId);
    const local = await this.prisma.local.findFirst({ where: { id: localId, companyId: company.id } });
    if (!local) throw new NotFoundException("LOCAL_NOT_FOUND");
    return local;
  }

  async updateLocal(userId: string, localId: string, body: any) {
    const local = await this.getLocal(userId, localId);
    return this.prisma.local.update({
      where: { id: local.id },
      data: {
        name: body.name ?? local.name,
        address: body.address ?? local.address
      }
    });
  }

  async regenerateChecklist(userId: string, localId: string) {
    const local = await this.getLocal(userId, localId);
    await this.prisma.requirementInstance.deleteMany({ where: { localId: local.id } });
    await this.generateChecklist(local.id, local.profile as Profile, local.modules as ModuleKey[], local.comunaId);
    return { ok: true };
  }

  private classify(answers: OnboardingAnswers): { profile: Profile; modules: ModuleKey[] } {
    const modules: ModuleKey[] = ["BASE"];

    if (answers.hasWorksOrChange) modules.push("DOM");
    if (answers.hasFood) modules.push("SANITARIO");
    if (answers.hasTransport || answers.vehicleIsPrimary) modules.push("TRANSPORTE");

    if (answers.hasTransport || answers.vehicleIsPrimary) {
      return { profile: "P3", modules };
    }

    if (answers.hasFood) {
      return { profile: "P2", modules };
    }

    if (answers.hasWorksOrChange) {
      return { profile: "P4", modules };
    }

    return { profile: "P1", modules };
  }

  private async generateChecklist(localId: string, profile: Profile, modules: ModuleKey[], comunaId: string) {
    const templates = await this.prisma.requirementTemplate.findMany({
      where: {
        isActive: true,
        module: { in: modules },
        applicableProfiles: { has: profile },
        OR: [{ comunaId: null }, { comunaId }]
      }
    });
    type Template = (typeof templates)[number];

    if (templates.length === 0) return;

    await this.prisma.requirementInstance.createMany({
      data: templates.map((template: Template) => ({
        localId,
        templateId: template.id,
        status: "NOT_STARTED",
        priority: "MED"
      }))
    });
  }
}
