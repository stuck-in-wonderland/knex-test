# your node version
FROM node:20-alpine AS deps-prod

WORKDIR /app

COPY ./package*.json .

ARG GOOGLE_KEY_FILE_PATH

RUN npm install --omit=dev

FROM deps-prod AS build

RUN npm install --include=dev

COPY . .

RUN npm run build

FROM node:20-alpine AS prod

WORKDIR /app

COPY --from=build /app/${GOOGLE_KEY_FILE_PATH}  ${GOOGLE_KEY_FILE_PATH}
COPY --from=build /app/package*.json .
COPY --from=deps-prod /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist