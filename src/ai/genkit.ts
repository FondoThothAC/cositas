import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

// Inicialización de Genkit con el plugin de Google AI
export const ai = genkit({
  plugins: [googleAI()], // Plugin para usar modelos de Google
  model: 'googleai/gemini-2.5-flash', // Modelo por defecto: Gemini 2.5 Flash
});
