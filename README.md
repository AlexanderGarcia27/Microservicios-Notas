# Notas Microservicios

Sistema de microservicios para gestión de notas con arquitectura distribuida.

## 🏗️ Arquitectura

- **usuarios-service**: Gestión de usuarios y autenticación
- **notas-service**: CRUD de notas
- **frontend-dashboard**: Interfaz de administración
- **MongoDB**: Base de datos NoSQL

## 🚀 Despliegue en Render

### Pasos para desplegar:

1. **Crear cuenta en [render.com](https://render.com)**
2. **Conectar tu repositorio de GitHub**
3. **Configurar variables de entorno:**
   - `MONGODB_URI`: URL de conexión a MongoDB Atlas
   - `NODE_ENV`: production
   - `PORT`: Puerto del servicio

### Variables de entorno requeridas:

```bash
MONGODB_URI=mongodb+srv://2022231:Alexander270102@cluesterapiutsh.zg9cc.mongodb.net/notasdb?retryWrites=true&w=majority&appName=cluesterAPIUTSH
NODE_ENV=production
PORT=3000  # Para usuarios-service
PORT=3001  # Para notas-service  
PORT=3002  # Para frontend-dashboard
```

## 📦 Estructura del Proyecto

```
notas-microservicios/
├── usuarios-service/     # Servicio de usuarios
├── notas-service/        # Servicio de notas
├── frontend/            # Dashboard React
├── docker-compose.yml   # Configuración Docker
├── render.yaml         # Configuración Render
└── README.md           # Este archivo
```

## 🔧 Desarrollo Local

```bash
# Clonar repositorio
git clone <tu-repositorio>

# Instalar dependencias
cd usuarios-service && npm install
cd ../notas-service && npm install
cd ../frontend && npm install

# Ejecutar con Docker
docker-compose up --build
```

## 🌐 URLs de Producción

- **Frontend Dashboard**: https://frontend-dashboard.onrender.com
- **Usuarios Service**: https://usuarios-service.onrender.com
- **Notas Service**: https://notas-service.onrender.com

## 📊 Endpoints Disponibles

### Usuarios Service
- `POST /auth/register` - Registrar usuario
- `POST /auth/login` - Iniciar sesión
- `GET /health` - Health check
- `GET /events` - Eventos recientes

### Notas Service
- `GET /notas` - Listar notas
- `POST /notas` - Crear nota
- `PUT /notas/:id` - Actualizar nota
- `DELETE /notas/:id` - Eliminar nota
- `GET /health` - Health check
- `GET /events` - Eventos recientes

## 🛠️ Tecnologías

- **Backend**: Node.js, Express.js
- **Base de Datos**: MongoDB
- **Frontend**: React, Vite, Ant Design
- **Contenedores**: Docker
- **Despliegue**: Render
- **Monitoreo**: Dashboard personalizado
