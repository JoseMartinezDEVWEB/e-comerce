# Dockerfile para el Backend de E-commerce

# Etapa de construcción
FROM node:20-alpine AS builder

WORKDIR /app

# Instalar dependencias
COPY package*.json ./
COPY prisma ./prisma/
RUN npm install

# Copiar el resto del código y generar el cliente de Prisma
COPY . .
RUN npx prisma generate

# Etapa de ejecución
FROM node:20-alpine

WORKDIR /app

# Copiar archivos necesarios desde la etapa de construcción
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/src ./src
COPY --from=builder /app/prisma ./prisma

# Exponer el puerto del servidor
EXPOSE 4000

# Comando para iniciar la aplicación (usar start si el código está transpilado o node src/index.js)
CMD ["node", "src/index.js"]
