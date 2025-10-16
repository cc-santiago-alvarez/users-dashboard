# Configuración del Webhook n8n para el Chat Widget

## 🔧 Configuración del Webhook

Para que el chat widget funcione correctamente con n8n, necesitas configurar el webhook de la siguiente manera:

### 📡 Datos que Recibe el Webhook

El chat widget envía los siguientes datos al webhook:

```json
{
  "message": "¿Cuántos usuarios activos tenemos?",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "context": "dashboard-analytics",
  "source": "users-dashboard",
  "sessionId": "dashboard-chat-1705312200000-abc123def",
  "conversationHistory": [
    {
      "id": "1",
      "text": "¡Hola! Soy tu asistente de análisis de datos...",
      "sender": "ai",
      "timestamp": "2024-01-15T10:29:00.000Z"
    }
  ]
}
```

### 🎯 Configuración del Nodo Simple Memory

**CRÍTICO:** Para evitar el error "No session ID found", configura el nodo Simple Memory de la siguiente manera:

1. **Session ID Field:** Configura el campo `sessionId` del input
2. **Memory Type:** Buffer Window Memory
3. **Window Size:** 10 (para mantener las últimas 10 interacciones)

### 📋 Configuración Paso a Paso

#### 1. Webhook Node
- **HTTP Method:** POST
- **Path:** `/webhook-test/c3ca668f-6b06-4650-89ed-a94f2517623e`
- **Response Mode:** On Received

#### 2. Simple Memory Node
```json
{
  "sessionId": "={{ $json.sessionId }}",
  "windowSize": 10,
  "memoryType": "bufferWindow"
}
```

#### 3. Agent Node
- **Memory:** Conecta el nodo Simple Memory
- **Tools:** Configura las herramientas necesarias para analizar datos del dashboard

### 🔍 Estructura del Workflow Recomendada

```
Webhook → Simple Memory → Agent → Response
```

### 🚨 Solución al Error "No session ID found"

El error ocurre porque el nodo Simple Memory no puede encontrar el session ID. Asegúrate de:

1. **Mapear correctamente el sessionId:**
   ```json
   {
     "sessionId": "={{ $json.sessionId }}"
   }
   ```

2. **Verificar que el webhook recibe el sessionId:**
   - El frontend envía automáticamente el sessionId
   - Se genera un nuevo sessionId para cada nueva conversación
   - Se mantiene persistente durante la sesión

### 📤 Respuesta Esperada

El webhook debe devolver una respuesta en el siguiente formato:

```json
{
  "response": "Actualmente tienes 1,847 usuarios activos de un total de 2,093 usuarios registrados. Esto representa una tasa de adopción del 88.2%."
}
```

### 🔧 Configuración Avanzada

#### Para Análisis de Datos del Dashboard:

El webhook puede acceder a los siguientes datos del contexto:

- **Usuarios totales:** 2,093
- **Usuarios activos:** 1,847
- **Agencias:** 9 (6 activas)
- **Países:** Colombia, Venezuela, México
- **Ciudades principales:** Sabaneta, Bello, Medellín, Itagui

#### Ejemplo de Herramientas para el Agent:

1. **Análisis de KPIs**
2. **Distribución geográfica**
3. **Métricas organizacionales**
4. **Tendencias temporales**

### 🐛 Troubleshooting

#### Error: "No session ID found"
- ✅ Verificar que el nodo Simple Memory está configurado con `sessionId: "={{ $json.sessionId }}"`
- ✅ Confirmar que el webhook recibe el campo `sessionId`
- ✅ Asegurar que el nodo Simple Memory está conectado correctamente al Agent

#### Error: "Memory not found"
- ✅ Verificar la configuración del Buffer Window Memory
- ✅ Confirmar que el Window Size está configurado correctamente

### 📝 Notas Importantes

1. **Session ID Persistente:** El frontend mantiene el mismo session ID durante toda la sesión del navegador
2. **Nuevo Session ID:** Se genera un nuevo session ID cuando el usuario hace clic en "Nuevo chat"
3. **Historial de Conversación:** Se envían los últimos 10 mensajes para contexto
4. **Timeout:** El webhook debe responder en menos de 30 segundos para evitar timeouts en el frontend
