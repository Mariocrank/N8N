# Ride Dispatcher con n8n + Expo

Repositorio base para la práctica integradora de despacho de viajes usando `n8n` local y una app móvil en React Native con Expo.

## GitHub

Agrega aquí el enlace público de tu repositorio al inicio del PDF:

`https://github.com/tu-usuario/tu-repo`

## 1. Levantar n8n

El archivo oficial ya está en [docker-compose/docker-compose.yml](/C:/Users/Mario/Desktop/N8N/docker-compose/docker-compose.yml).

```bash
cd docker-compose
docker compose up -d
```

Luego abre `http://localhost:5678`.

## 2. Importar el flujo

1. Entra a n8n.
2. Usa `Import from File`.
3. Importa [n8n/workflows/ride-dispatch-workflow.json](/C:/Users/Mario/Desktop/N8N/n8n/workflows/ride-dispatch-workflow.json).
4. Abre el nodo `DeepSeek Chat Model` y selecciona tu credencial real de DeepSeek.
5. Si quieres, cambia el modelo por el que tengan disponible en su cuenta.
6. Activa el workflow.
7. Ejecuta una prueba desde la app para que aparezca en `Execution List`.

Nota:
El workflow incluido ya usa un `AI Agent` real con `DeepSeek Chat Model`. Antes de activarlo, necesitas elegir tu credencial en ese nodo porque el archivo exportado no puede traer una credencial funcional para tu instancia.

## 3. Ejecutar la app Expo

```bash
npm install
npm start
```

La app está en [App.js](/C:/Users/Mario/Desktop/N8N/App.js).

Antes de probar en teléfono físico, cambia el valor del webhook por la IP local de tu computadora, por ejemplo:

`http://192.168.1.50:5678/webhook/ride-dispatch`

## 4. Qué evidencia tomar

PDF:

1. Enlace público y clickable al repo de GitHub al inicio del documento.
2. Captura completa de n8n mostrando el flujo entero, `Active` y `Execution List`.
3. Captura de la app antes de enviar la petición.
4. Captura de la app mostrando conductor, auto, distancia y tiempo estimado.

También puedes apoyarte en [docs/pdf-checklist.md](/C:/Users/Mario/Desktop/N8N/docs/pdf-checklist.md).

## 5. Flujo esperado

La app envía:

```json
{
  "prompt": "Necesito un viaje del Aeropuerto de Tijuana a Zona Rio"
}
```

La respuesta del webhook será similar a:

```json
{
  "origin": "Aeropuerto De Tijuana",
  "destination": "Zona Rio",
  "driverName": "Ana Torres",
  "car": "Toyota Prius 2021",
  "distanceKm": 0.7,
  "etaMinutes": 3,
  "requestedAt": "2026-07-02T00:00:00.000Z"
}
```
