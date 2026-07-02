// 1. Configuracion del chatbot
const API_KEY = "Pega-aqui-tu-APIKEY";
const MODEL = "gemini-2.5-flash-lite";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
const SYSTEM_PROMPT = "Responde siempre en español, de forma clara y breve.";

// 2. Elementos que JavaScript necesita controlar
const chatForm = document.querySelector("#chatForm");
const chatMessages = document.querySelector("#chatMessages");
const userInput = document.querySelector("#userInput");
const sendBtn = document.querySelector("#sendBtn");

// 3. Historial para que la IA recuerde la conversacion
const conversation = [];

// 4. Cuando el usuario envia el formulario
chatForm.addEventListener("submit", async (event) => {
  // Evita que el formulario recargue la pagina.
  event.preventDefault();

  // trim() quita espacios al inicio y al final del mensaje.
  const userText = userInput.value.trim();
  if (!userText) return;

  if (API_KEY === "TU_API_KEY_AQUI") {
    addMessage("ai error", "Primero pega tu API key en script.js.");
    return;
  }

  // Mostramos inmediatamente el mensaje del usuario.
  addMessage("user", userText);
  userInput.value = "";
  sendBtn.disabled = true;

  // Gemini espera los mensajes con role y parts.
  conversation.push({ role: "user", parts: [{ text: userText }] });

  // Guardamos este elemento para borrarlo cuando llegue la respuesta.
  const typing = showTyping();

  try {
    // await espera la respuesta de Gemini antes de continuar.
    const aiText = await askGemini();
    typing.remove();
    addMessage("ai", aiText);

    // Agregamos la respuesta al historial para mantener contexto.
    conversation.push({ role: "model", parts: [{ text: aiText }] });
  } catch (error) {
    typing.remove();

    // Si algo falla, quitamos el ultimo mensaje del historial.
    conversation.pop();
    addMessage("ai error", "Hubo un error: " + error.message);
  }

  sendBtn.disabled = false;
  userInput.focus();
});

// 5. Enter envia el mensaje. Shift + Enter crea una nueva linea
userInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();

    // Reutilizamos el evento submit en vez de repetir codigo.
    chatForm.requestSubmit();
  }
});

// 6. Llamada a la API de Gemini usando fetch()
async function askGemini() {
  // Enviamos una solicitud POST con datos en formato JSON.
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": API_KEY,
    },
    body: JSON.stringify({
      // systemInstruction le dice a la IA como debe comportarse.
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },

      // contents contiene toda la conversacion hasta este momento.
      contents: conversation,
    }),
  });

  // Convertimos la respuesta de texto JSON a un objeto de JavaScript.
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.error?.message || "No se pudo conectar con Gemini.");
  }

  // Extraemos el texto dentro de la respuesta JSON
  return data.candidates[0].content.parts[0].text;
}

// 7. Agrega un mensaje nuevo en pantalla
function addMessage(role, text) {
  // Evitamos insertar HTML peligroso y permitimos negritas con **texto**.
  const safeText = text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

  // insertAdjacentHTML agrega el nuevo mensaje sin borrar los anteriores.
  chatMessages.insertAdjacentHTML(
    "beforeend",
    `
    <article class="message ${role}">
      <div class="bubble">${safeText}</div>
    </article>
  `,
  );

  // Baja el scroll para mostrar el ultimo mensaje.
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 8. Muestra los tres puntos de "escribiendo..."
function showTyping() {
  // Este mensaje temporal se borra cuando Gemini responde.
  chatMessages.insertAdjacentHTML(
    "beforeend",
    `
    <article class="message ai typing">
      <div class="bubble">
        <span class="dot"></span>
        <span class="dot"></span>
        <span class="dot"></span>
      </div>
    </article>
  `,
  );

  chatMessages.scrollTop = chatMessages.scrollHeight;
  return chatMessages.lastElementChild;
}
