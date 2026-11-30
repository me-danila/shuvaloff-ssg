# syntax=docker/dockerfile:1
FROM oven/bun:1 AS builder
WORKDIR /app
COPY package.json bun.lock ./
COPY patches ./patches
RUN --mount=type=cache,target=/root/.bun \
    bun install --frozen-lockfile
COPY . .
ENV NODE_OPTIONS="--max-old-space-size=3072" \
    SHARP_CONCURRENCY=6
RUN --mount=type=cache,target=/app/.next \
    --mount=type=cache,target=/app/public/nextImageExportOptimizer \
    --mount=type=cache,target=/app/remoteImagesForOptimization \
    --mount=type=cache,target=/app/cache/image-hashes \
    cp -r /app/cache/image-hashes/. public/ 2>/dev/null || true && \
    bun run build && \
    cp public/next-image-export-optimizer-hashes.json /app/cache/image-hashes/ 2>/dev/null || true

FROM busybox:1.36.1-musl
RUN echo ".mp4:video/mp4" > /etc/httpd.conf
WORKDIR /srv
COPY --from=builder /app/out ./
EXPOSE 5171
CMD ["httpd", "-f", "-p", "5171", "-c", "/etc/httpd.conf", "-h", "/srv"]
