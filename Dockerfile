# Git-context build for the dedicated Viennoise service. Never pass credentials at build time.
FROM node:22-bookworm-slim AS build
WORKDIR /srv/viennoise
RUN npm install --global --no-audit --no-fund bun@1.4.5
COPY package.json bun.lock bunfig.toml ./
RUN bun install --frozen-lockfile
COPY tsconfig.json vite.config.ts ./
COPY src ./src
COPY public ./public
ARG SOURCE_COMMIT
ENV NITRO_PRESET=node-server
RUN node -e 'if (!/^[0-9a-f]{40}$/.test(process.env.SOURCE_COMMIT || "")) throw Error("Provide SOURCE_COMMIT at build time")' \
 && bun run build \
 && test -f .output/server/index.mjs

FROM node:22-bookworm-slim AS runtime
WORKDIR /srv/viennoise
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl \
 && rm -rf /var/lib/apt/lists/*
COPY --from=build /srv/viennoise/.output ./.output
ARG SOURCE_COMMIT
LABEL org.opencontainers.image.revision=${SOURCE_COMMIT}
ENV NODE_ENV=production HOST=0.0.0.0 PORT=3000
USER node
EXPOSE 3000
HEALTHCHECK --interval=15s --timeout=5s --start-period=15s --retries=3 \
  CMD curl -fsS --max-time 4 "http://127.0.0.1:${PORT}/healthz" > /dev/null || exit 1
CMD ["node", ".output/server/index.mjs"]
