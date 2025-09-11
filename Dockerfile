# ----------------------------
# 1. Build-Stage
# ----------------------------
FROM --platform=$BUILDPLATFORM node:24 AS build

ENV NODE_ENV=development
ENV NODE_OPTIONS="--max-old-space-size=4096"

WORKDIR /build

# Install pnpm globally
RUN cd /build \
    && corepack disable \
    && npm install -g pnpm

# Copy only package files first for better caching
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./

# Install dependencies
RUN pnpm install --frozen-lockfile --unsafe-perm

# Copy rest of the project
COPY . .

# Build Nuxt app
RUN pnpm nuxi prepare \
    && pnpm build

# ----------------------------
# 2. Runtime-Stage
# ----------------------------
FROM --platform=$TARGETPLATFORM node:24 AS runtime

ENV NODE_ENV=production

WORKDIR /app

# Optional: Install build dependencies (required to compile sharp natively)
RUN apt-get update \
    && apt-get upgrade -y \
    && rm -rf /var/lib/apt/lists/*

RUN corepack disable \
    && npm install -g pnpm

# Optional: non-root user
RUN useradd -m -u 980 nuxtuser

# Kopiere nur, was nötig ist
COPY --from=build /build/package.json ./package.json
COPY --from=build /build/pnpm-lock.yaml ./pnpm-lock.yaml
COPY --from=build /build/pnpm-workspace.yaml ./pnpm-workspace.yaml
COPY --from=build /build/.output ./.output

# Jetzt saubere Prod-Installation für Zielplattform
RUN pnpm install --prod --unsafe-perm

ENV SHARP_IGNORE_GLOBAL_LIBVIPS=1

RUN chown -R nuxtuser:nuxtuser /app
USER nuxtuser

EXPOSE 3000

CMD ["node", ".output/server/index.mjs"]