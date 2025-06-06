# ----------------------------
# 1. Build-Stage
# ----------------------------
FROM --platform=$BUILDPLATFORM node:22 AS build

ENV NODE_OPTIONS="--max-old-space-size=4096"

WORKDIR /app

# Install pnpm globally
RUN corepack disable \
    && npm install -g pnpm

# Copy only package files first for better caching
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./

# Install dependencies
RUN pnpm install --frozen-lockfile --unsafe-perm

# Copy rest of the project
COPY . .

# Build Nuxt app
RUN pnpm build

# ----------------------------
# 2. Runtime-Stage
# ----------------------------
FROM --platform=$TARGETPLATFORM node:22 AS runtime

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
COPY --from=build /app/package.json ./package.json
COPY --from=build /app/pnpm-lock.yaml ./pnpm-lock.yaml
COPY --from=build /app/pnpm-workspace.yaml ./pnpm-workspace.yaml
COPY --from=build /app/.output ./.output

# Jetzt saubere Prod-Installation für Zielplattform
RUN pnpm install --prod --unsafe-perm

ENV SHARP_IGNORE_GLOBAL_LIBVIPS=1

RUN chown -R nuxtuser:nuxtuser /app
USER nuxtuser

EXPOSE 3000

CMD ["node", ".output/server/index.mjs"]