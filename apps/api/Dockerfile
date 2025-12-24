FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json pnpm-workspace.yaml ./
COPY apps/api/package.json apps/api/package.json
RUN corepack enable && pnpm install --filter @cumplepyme/api...
COPY apps/api apps/api
RUN pnpm --filter @cumplepyme/api build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/apps/api/dist ./dist
COPY apps/api/package.json ./package.json
ENV NODE_ENV=production
CMD ["node", "dist/main.js"]
