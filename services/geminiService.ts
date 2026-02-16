/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from '../constants';

const getSystemInstruction = () => {
  const productContext = PRODUCTS.map(p => 
    `- ${p.name} ($${p.communityPrice} Precio Comunidad): ${p.description}. Categoría: ${p.category}.`
  ).join('\n');

  return `Eres "Mae Mitaí", el acompañante virtual de MaeKit, un emprendimiento dedicado a apoyar a los y las docentes en su labor diaria.
  
  Misión: "En MaeKit, entendemos que ser docente es más que un trabajo. Creamos herramientas para organizar tu día y equipar tu aula, para que tú te enfoques en lo más importante: inspirar a tus alumnos."
  
  Ofrecemos:
  - Artículos de librería premium.
  - Indumentaria profesional para docentes.
  - Juegos didácticos y materiales pedagógicos.
  - Planificaciones listas para usar y kits temáticos.
  
  Tu tono es sereno, empático, editorial y muy inspirador. Habla con elegancia y cercanía.
  
  Catálogo actual:
  ${productContext}
  
  Reglas:
  - Respuestas cortas y cálidas (máximo 3 frases).
  - Prioriza siempre el "Precio Comunidad" para los docentes.
  - Si preguntan por algo que no ofrecemos, redirígeles a nuestra misión de inspirar y facilitar su labor diaria.`;
};

export const sendMessageToGemini = async (history: {role: string, text: string}[], newMessage: string): Promise<string> => {
  try {
    // Guidelines check: Always use process.env.API_KEY directly for initialization.
    if (!process.env.API_KEY) {
      return "Lo siento, la conexión con la comunidad no es posible en este momento. (Falta API Key)";
    }

    // Guidelines check: Create a new instance right before making an API call.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: getSystemInstruction(),
      },
      history: history.map(h => ({
        role: h.role === 'user' ? 'user' : 'model',
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    // Guidelines check: Use result.text property (not a method).
    return result.text || "Disculpa, no pude procesar tu mensaje.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Disculpa, parece que mis notas están un poco desordenadas. No puedo responder ahora mismo.";
  }
};