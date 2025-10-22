FROM mongo:6

# Exponer puerto 27017
EXPOSE 27017

# Crear directorio para datos
RUN mkdir -p /data/db

# Comando por defecto
CMD ["mongod", "--bind_ip_all"]
