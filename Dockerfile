# Site KolHome : rendu serveur (SSR) des trois langues, servi par Node.
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
# « build » compile les trois langues puis écrit les versions Brotli et gzip des fichiers.
RUN npm run build

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=4000
# Le serveur produit par Angular embarque ses dépendances : seul dist/ est copié.
COPY --from=build --chown=node:node /app/dist/kolhome-web ./dist/kolhome-web
USER node
EXPOSE 4000
CMD ["node", "dist/kolhome-web/server/server.mjs"]
