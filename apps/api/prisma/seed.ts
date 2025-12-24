import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const comunas = [
    "Tome",
    "Penco",
    "Lirquen",
    "Concepcion",
    "Talcahuano",
    "San Pedro de la Paz"
  ];

  for (const name of comunas) {
    await prisma.comuna.upsert({
      where: { name },
      update: {},
      create: { name }
    });
  }

  const templates = [
    {
      code: "BASE_SII",
      title: "Inicio de actividades SII",
      description: "Registrar inicio de actividades ante el SII.",
      module: "BASE",
      applicableProfiles: ["P1", "P2", "P3", "P4"]
    },
    {
      code: "BASE_PATENTE",
      title: "Patente municipal vigente",
      description: "Mantener patente municipal al dia.",
      module: "BASE",
      applicableProfiles: ["P1", "P2", "P3", "P4"]
    },
    {
      code: "SANITARIO_AUT",
      title: "Autorizacion sanitaria vigente",
      description: "Contar con autorizacion sanitaria de SEREMI vigente.",
      module: "SANITARIO",
      applicableProfiles: ["P2", "P4"]
    },
    {
      code: "TRANSPORTE_PERMISO",
      title: "Permiso de circulacion vigente",
      description: "Permiso de circulacion anual vigente.",
      module: "TRANSPORTE",
      applicableProfiles: ["P3"]
    },
    {
      code: "DOM_CAMBIO",
      title: "Cambio de destino aprobado",
      description: "Documento DOM que acredita el cambio de destino.",
      module: "DOM",
      applicableProfiles: ["P4", "P2", "P1"]
    }
  ];

  for (const tpl of templates) {
    await prisma.requirementTemplate.upsert({
      where: { code: tpl.code },
      update: {},
      create: {
        code: tpl.code,
        title: tpl.title,
        description: tpl.description,
        module: tpl.module as any,
        applicableProfiles: tpl.applicableProfiles as any
      }
    });
  }
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
