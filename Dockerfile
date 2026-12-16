FROM node:22-alpine

LABEL io.modelcontextprotocol.server.name="io.github.umitunkergh/iknalens-mcp-server"
LABEL org.opencontainers.image.source="https://github.com/umitunkergh/iknalens-mcp-server"

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY src ./src

ENTRYPOINT ["node", "src/index.js"]
