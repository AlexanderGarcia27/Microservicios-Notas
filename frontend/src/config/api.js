// Configuración de URLs de API
const API_CONFIG = {
  // URLs de desarrollo (localhost)
  development: {
    usuariosService: 'http://localhost:3000',
    notasService: 'http://localhost:3001',
    frontendDashboard: 'http://localhost:3002'
  },
  
  // URLs de producción (Render) - URLs reales
  production: {
    usuariosService: 'https://usuarios-service-09gt.onrender.com',
    notasService: 'https://notas-service.onrender.com',
    frontendDashboard: 'https://frontend-dashboard-gctu.onrender.com'
  }
};

// Detectar el entorno
const isDevelopment = import.meta.env.DEV;
const isProduction = import.meta.env.PROD;

// Seleccionar configuración según el entorno
const config = isDevelopment ? API_CONFIG.development : API_CONFIG.production;

export default config;
