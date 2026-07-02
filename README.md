# Chatbot con Google Gemini API

Proyecto principiante para un taller de 60 a 90 minutos.

## Archivos

- `index.html`: estructura de la interfaz.
- `style.css`: estilos visuales del chatbot.
- `script.js`: interaccion, consumo de API y manejo de errores.

## Como usar

1. Abre `script.js`.
2. Reemplaza `TU_API_KEY_AQUI` por tu API key de Google Gemini.
3. Abre `index.html` en el navegador.
4. Escribe una pregunta.
5. Presiona **Enviar**.

## Nota de seguridad

Este proyecto usa la API key en el navegador solo con fines educativos. En produccion, la API key debe protegerse en un backend.

## Fuente de la API

La app usa el endpoint REST `models.generateContent` de Google Gemini con el modelo `gemini-2.5-flash-lite`, recomendado para talleres porque es ligero y adecuado para muchas pruebas cortas:

```txt
https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent
```
