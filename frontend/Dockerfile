FROM node:18

WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar código fuente
COPY . .

# Construir la aplicación
RUN npm run build

# Exponer puerto
EXPOSE 3002

# Comando para servir la aplicación
CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "3002"]