# Dashboard Analítico de Usuarios y Agencias

Un dashboard interactivo para visualizar métricas de usuarios y agencias de una organización, desarrollado con React, TypeScript y Recharts.

## 🚀 Características

### Funcionalidades Principales
- **Conexión en Tiempo Real**: Lectura de datos desde Google Sheets
- **Filtros Globales**: Filtrado por país, ciudad, agencia, rol, estado y más
- **Visualizaciones Interactivas**: Gráficos de barras, pie charts, y más
- **Diseño Responsive**: Optimizado para mobile, tablet y desktop
- **Tema Oscuro/Claro**: Soporte para ambos modos de visualización

### Secciones del Dashboard

#### 1. Resumen General (KPIs)
- Total usuarios activos vs inactivos
- Total de agencias activas
- Tasa de adopción (% usuarios activos)
- Ratio líder/colaborador
- Salario base promedio general
- Crecimiento mensual de usuarios

#### 2. Análisis Demográfico
- Usuarios por país (Top 10)
- Distribución por ciudad (Top 5)
- Distribución etaria

#### 3. Estructura Organizacional
- Usuarios por agencia
- Distribución por roles
- Top 10 posiciones más comunes
- Líderes vs colaboradores
- Estadísticas de equipos

## 🛠️ Stack Tecnológico

- **Frontend**: React 18 con TypeScript
- **Visualizaciones**: Recharts
- **UI Components**: shadcn/ui + Radix UI
- **Styling**: Tailwind CSS
- **Iconos**: Lucide React
- **Manejo de Datos**: Papa Parse (CSV parsing)
- **Build Tool**: Vite

## 📦 Instalación

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd users-dashboard
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   # o
   yarn install
   ```

3. **Configurar Google Sheets**
   
   El dashboard puede usar datos de Google Sheets o datos de ejemplo. Por defecto usa datos de ejemplo.

   **Opción A: Usar tus propios Google Sheets**
   1. Crea un Google Sheet con datos de usuarios
   2. Haz el sheet público: 
      - Ve a "Compartir" → "Cambiar a cualquier usuario con el enlace"
      - Selecciona "Lector" para los permisos
   3. Obtén el ID del sheet de la URL
   4. Actualiza `src/config/index.ts`:
      ```typescript
      GOOGLE_SHEETS: {
        ENABLED: true,
        USERS_CSV_URL: 'https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/export?format=csv',
      }
      ```
   
   **Nota:** Las agencias se cargan desde datos reales predefinidos que incluyen información completa de todas las oficinas de la organización.

   **Chat con IA:** El dashboard incluye un chat integrado que se conecta a un sistema de IA con embeddings para consultar información específica de la base de datos.

   **Opción B: Usar solo datos de ejemplo**
   En `src/config/index.ts`, cambia:
   ```typescript
   SAMPLE_DATA: {
     FORCE_SAMPLE_DATA: true,
   }
   ```

   **Opción C: Datos de ejemplo como fallback (Recomendado)**
   Mantén la configuración por defecto. Si Google Sheets no es accesible, automáticamente usará datos de ejemplo.

4. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   # o
   yarn dev
   ```

5. **Abrir en el navegador**
   ```
   http://localhost:5173
   ```

## 📊 Estructura de Datos

### Hoja 1: Usuarios
Las siguientes columnas son utilizadas por el dashboard:

**Datos Básicos:**
- `first_name`, `last_name`, `email`
- `country_code`, `city`, `address`
- `phone`, `position`, `occupation`

**Datos Organizacionales:**
- `agencyId`, `team_name`, `role`
- `is_leader`, `status`
- `registered_at`, `date_of_entry`

**Datos Financieros:**
- `base_salary`, `bonoPlus`
- `limit_to_buy`

**Datos de Perfil:**
- `avatar_url`, `has_avatar`
- `about_me`, `interests`
- `birthday_date`

**Permisos Administrativos:**
- `adminBalance`, `adminMarket`, `adminCommunication`
- `storeAdmin`, `adminLibrary`, `adminBlooming`
- `adminQuestLink`, `adminLeaderboard`, `adminCDI`

### Hoja 2: Agencias
- `_id`, `name`, `countryCode`
- `address`, `phone`, `floors`
- `balanceModule`, `main`, `external`
- `currencyId`, `isRemove`

## 🎨 Personalización

### Colores del Tema
Los colores se pueden personalizar en `src/index.css`:

```css
:root {
  --primary: 217.2 91.2% 59.8%;
  --secondary: 217.2 32.6% 17.5%;
  /* ... más variables de color */
}
```

### Métricas Personalizadas
Para agregar nuevas métricas, edita los componentes en `src/components/dashboard/`:

1. **KPIs**: `src/components/dashboard/KPICards.tsx`
2. **Gráficos Demográficos**: `src/components/dashboard/DemographicCharts.tsx`
3. **Estructura Organizacional**: `src/components/dashboard/OrganizationalCharts.tsx`

### Filtros Personalizados
Los filtros se pueden modificar en `src/components/layout/Sidebar.tsx`.

## 🚀 Despliegue

### Build para Producción
```bash
npm run build
```

### Despliegue en Vercel
```bash
npm install -g vercel
vercel --prod
```

### Despliegue en Netlify
1. Conecta tu repositorio a Netlify
2. Configura el build command: `npm run build`
3. Configura el publish directory: `dist`

## 📈 Métricas Calculadas

### Edad
Calculada desde `birthday_date` a la fecha actual.

### Antigüedad
Calculada desde `date_of_entry` a la fecha actual (en años).

### Completitud de Perfil
Porcentaje de campos completados sobre el total de campos relevantes.

### Usuarios Activos
Usuarios donde `status !== "inactive"` y `isRemove !== true`.

### Normalización de Países
Los códigos de país se normalizan usando un mapeo predefinido.

## 🔧 Solución de Problemas

### Error de CORS
Si encuentras errores de CORS al cargar datos de Google Sheets:
1. Verifica que el Google Sheet sea público
2. Usa la URL de exportación CSV correcta
3. Considera usar un proxy o CORS-anywhere para desarrollo

### Datos No Cargados
1. Verifica la conexión a internet
2. Confirma que el Google Sheet sea accesible públicamente
3. Revisa la consola del navegador para errores específicos

### Rendimiento Lento
1. Reduce el número de registros en los gráficos
2. Implementa paginación en tablas grandes
3. Usa `React.memo` para componentes pesados

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Soporte

Para soporte técnico o preguntas:
- Abre un issue en GitHub
- Contacta al equipo de desarrollo

---

**Nota**: Este dashboard está diseñado para manejar grandes volúmenes de datos de manera eficiente. Para datasets muy grandes (>10,000 registros), considera implementar paginación o virtualización adicional.
