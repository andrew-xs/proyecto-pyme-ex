# CumplePyme MVP

Monorepo para API (NestJS), Web (Next.js) y shared.

## Comandos

- Instalar dependencias: `pnpm install`
- Levantar API: `pnpm --filter @cumplepyme/api dev`
- Levantar Web: `pnpm --filter @cumplepyme/web dev`
- Docker local: `docker compose -f infra/docker-compose.yml up -d`

## Prisma

- Generar cliente: `pnpm --filter @cumplepyme/api prisma:generate`
- Migrar: `pnpm --filter @cumplepyme/api prisma:migrate`
- Seed: `pnpm --filter @cumplepyme/api prisma:seed`

## Variables

Ver `.env.example`.
