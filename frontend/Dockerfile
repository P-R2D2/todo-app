FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
# Remove default config
RUN rm /etc/nginx/conf.d/default.conf
# Copia o template — nginx:alpine processa automaticamente
# arquivos .template em /etc/nginx/templates/ via envsubst
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html

# Valor padrão para o endereço do backend
# Ajuste no Dokploy via variável de ambiente
ENV BACKEND_URL=http://host.docker.internal:4000

EXPOSE 80