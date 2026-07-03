# Checklist para el PDF

## Portada mínima

- Nombre de la materia o práctica
- Integrantes
- Fecha
- Enlace público y clickable al repositorio de GitHub

## Evidencia 1: n8n

- Captura completa del canvas con los 4 nodos visibles
- Indicador `Active` visible
- `Execution List` visible con al menos una ejecución exitosa

## Evidencia 2: App móvil

- Pantalla antes de enviar el prompt
- Pantalla durante carga si quieren reforzar la evidencia
- Pantalla final con conductor, auto, distancia y ETA

## Texto breve sugerido

`La app móvil en React Native (Expo) envía una solicitud en lenguaje natural al webhook de n8n. El flujo procesa el origen y destino, asigna el conductor más cercano y devuelve la respuesta estructurada que se renderiza dinámicamente en la interfaz.`

## Nota sobre el nodo IA

El workflow entregado ya usa `AI Agent`. Solo recuerden abrir el nodo del modelo y seleccionar su credencial real antes de activar el flujo. El agente debe devolver exactamente este JSON:

```json
{
  "origin": "texto",
  "destination": "texto"
}
```

El resto del flujo puede quedarse igual.
