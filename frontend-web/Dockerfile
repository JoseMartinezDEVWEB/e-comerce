# Dockerfile para el Frontend de E-commerce (Vite)

# Etapa de construcción
FROM node:20-alpine AS builder

WORKDIR /app

# Pasar la variable de entorno de la API en tiempo de construcción
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Etapa de producción con Nginx
FROM nginx:stable-alpine

COPY --from=builder /app/dist /usr/share/nginx/html

# Exponer el puerto 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
