# Chatbot con Google Gemini API

## Archivos

- `index.html`: estructura de la interfaz.
- `style.css`: estilos visuales del chatbot.
- `script.js`: interaccion, consumo de API y manejo de errores.
- `logo.png`: logo para la vista del chatbot.

## Como usar

1. Abre `script.js`.
2. Reemplaza `TU_API_KEY_AQUI` por tu API key de Google Gemini.
3. Abre `index.html` en el navegador.
4. Escribe una pregunta.
5. Presiona **Enviar**.

## Nota de seguridad

Este proyecto usa la API key en el navegador solo con fines educativos. En produccion, la API key debe protegerse en un backend.

## Fuente de la API

La app usa el endpoint REST `models.generateContent` de Google Gemini con el modelo `gemini-2.5-flash-lite`, para crear tu api key debes tener una cuenta en:

```txt
https://aistudio.google.com/
```
