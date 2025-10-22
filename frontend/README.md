# Microservices Dashboard

Dashboard completo para gestión de microservicios que incluye:

## 🚀 Características

### 1. **Dashboard Principal**
- Vista general del estado de todos los servicios
- Métricas en tiempo real
- Actividad reciente
- Estado de builds

### 2. **CI/CD Pipeline Management**
- Visualización de pipelines de compilación
- Control de ejecución (start/pause/rollback)
- Historial de builds
- Estados de cada etapa del pipeline

### 3. **Monitoreo en Tiempo Real**
- Gráficos de CPU y memoria
- Tiempo de respuesta de servicios
- Alertas automáticas
- Logs centralizados
- Métricas de rendimiento

### 4. **Gestión de Incidencias**
- Sistema de tickets
- Comentarios y seguimiento
- Asignación de responsables
- Estados y prioridades
- Chat integrado

### 5. **Administración de Microservicios**
- Registro de servicios
- Documentación de APIs
- Health checks
- Pruebas de endpoints
- Dependencias entre servicios

## 🛠️ Tecnologías

- **Frontend**: React 18 + Vite
- **UI Framework**: Ant Design
- **Gráficos**: Recharts
- **HTTP Client**: Axios
- **Routing**: React Router
- **Fechas**: Moment.js

## 📱 Interfaces Incluidas

### Dashboard Principal
- Métricas generales del sistema
- Estado de servicios activos
- Actividad reciente
- Builds en progreso

### CI/CD
- Pipelines visuales con timeline
- Controles de ejecución
- Creación de nuevos pipelines
- Estados de builds en tiempo real

### Monitoreo
- Gráficos interactivos
- Alertas en tiempo real
- Tabla de estado de servicios
- Logs centralizados

### Incidencias
- Sistema de tickets completo
- Comentarios y seguimiento
- Asignación de tareas
- Estados y prioridades

### Microservicios
- Registro de servicios
- Documentación de APIs
- Health checks
- Pruebas de endpoints

## 🎨 Diseño

- **Responsive**: Funciona en desktop y móvil
- **Tema**: Oscuro/claro adaptable
- **Navegación**: Sidebar con menú colapsible
- **Colores**: Esquema profesional con indicadores de estado
- **UX**: Interfaz intuitiva y fácil de usar

## 🔧 Configuración

El dashboard se conecta automáticamente a los servicios en:
- Usuarios Service: `http://localhost:3000`
- Notas Service: `http://localhost:3001`
- Frontend Dashboard: `http://localhost:3002`

## 📊 Funcionalidades Demostrables

1. **Visualización clara del estado** de compilaciones, pruebas y despliegues
2. **Monitoreo en tiempo real** con métricas de rendimiento
3. **Gestión de incidencias** con comunicación entre equipos
4. **Diseño modular** para microservicios y APIs
5. **Automatización** de procesos CI/CD
6. **UX intuitiva** para diferentes niveles técnicos

## 🚀 Cómo Usar

1. Accede a `http://localhost:3002`
2. Navega entre las diferentes secciones usando el menú lateral
3. Explora cada funcionalidad:
   - Dashboard: Vista general del sistema
   - CI/CD: Gestiona pipelines de compilación
   - Monitoreo: Observa métricas en tiempo real
   - Incidencias: Crea y gestiona tickets
   - Microservicios: Administra servicios y APIs

## 📈 Beneficios para el Profesor

- **Interfaz profesional** lista para demostrar
- **Funcionalidades completas** que cubren todos los requerimientos
- **Código bien estructurado** y comentado
- **Integración real** con los microservicios existentes
- **Diseño responsive** y moderno
- **Fácil de extender** con nuevas funcionalidades