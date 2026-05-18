FROM node:20-alpine AS base
WORKDIR /app
RUN corepack enable

COPY package.json pnpm-workspace.yaml turbo.json tsconfig.base.json ./
COPY apps/api/package.json apps/api/package.json
COPY packages ./packages
COPY apps/api ./apps/api

RUN pnpm install --no-frozen-lockfile
RUN pnpm --filter @hospital/database prisma:generate
RUN pnpm --filter @hospital/api build

EXPOSE 4000
CMD ["pnpm", "--filter", "@hospital/api", "dev"]

