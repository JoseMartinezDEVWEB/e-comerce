# 🚀 Guía de Despliegue y Uso del E-commerce

Esta guía detalla los pasos para configurar, ejecutar y desplegar el proyecto.

---

## 🛠️ Requisitos Previos

- **Node.js**: Versión 20 o superior.
- **Docker**: Para despliegue multiplataforma.
- **Cuentas en**: [Supabase](https://supabase.com/), [Render](https://render.com/) y [Vercel](https://vercel.com/).

---

## 📂 Estructura del Proyecto

- `backend/`: API REST en Express con Prisma ORM.
- `frontend-web/`: Aplicación React con Vite y Tailwind CSS.

---

## 1. Configuración de la Base de Datos (Supabase)

1. Crea un proyecto en **Supabase**.
2. Ve a **Project Settings > Database** y copia el **Connection String (URI)**.
3. Asegúrate de usar el modo `Direct connection` o `Transaction mode` según tus necesidades.
4. El formato debe ser similar a: `postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres`.

---

## 2. Despliegue del Backend (Render)

1. Sube tu código a **GitHub**.
2. En **Render**, crea un nuevo **Web Service**.
3. Conecta tu repositorio.
4. **Configuración**:
   - **Runtime**: `Docker`.
   - **Environment Variables**:
     - `DATABASE_URL`: Tu URI de Supabase.
     - `JWT_SECRET`: Una clave segura para los tokens.
     - `PORT`: `4000` (El Dockerfile ya lo expone).
5. Render construirá la imagen usando el `backend/Dockerfile` y la desplegará.

---

## 3. Despliegue del Frontend (Vercel)

1. En **Vercel**, crea un nuevo proyecto e importa el repositorio.
2. Selecciona la carpeta `frontend-web` como **Root Directory**.
3. **Framework Preset**: `Vite`.
4. **Environment Variables**:
   - `VITE_API_URL`: La URL de tu backend desplegado en Render (ej: `https://tu-api.onrender.com`).
5. Haz clic en **Deploy**.

---

## 🐳 Uso con Docker (Local o Cualquier Plataforma)

Si deseas probarlo localmente con Docker:

### Backend
```bash
cd backend
docker build -t ecommerce-backend .
docker run -p 4000:4000 --env DATABASE_URL="..." ecommerce-backend
```

### Frontend
```bash
cd frontend-web
docker build -t ecommerce-frontend --build-arg VITE_API_URL="http://localhost:4000" .
docker run -p 80:80 ecommerce-frontend
```

---

## 💻 Desarrollo Local (Sin Docker)

### Backend
1. `cd backend`
2. `npm install`
3. Ajusta el `.env` con tus credenciales locales o de Supabase.
4. `npx prisma db push` (Sincroniza el esquema).
5. `npm run dev`

### Frontend
1. `cd frontend-web`
2. `npm install`
3. `npm run dev`

---

## 📝 Notas Adicionales
- El frontend está configurado para usar `http://localhost:4000` por defecto si no se provee `VITE_API_URL`.
- El backend incluye una etapa multi-stage en el Dockerfile para mayor eficiencia.
