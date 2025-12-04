import { GoogleGenAI } from '@google/genai';
import { Ingredient } from '../types';
import { GEMINI_API_KEY } from '../constants';

export const generatePizzaIdentity = async (
  teamName: string,
  ingredients: Ingredient[]
) => {
  if (!GEMINI_API_KEY)
    return { name: `Pizza de ${teamName}`, description: 'Deliciosa.' };

  const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
  const ingList = ingredients.map((i) => i.name).join(', ');

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Nombra una pizza hecha por el equipo "${teamName}" con: ${ingList}. Devuelve JSON: { "name": "...", "description": "..." }`,
      config: { responseMimeType: 'application/json' },
    });
    return JSON.parse(response.text || '{}');
  } catch (e) {
    return { name: `Pizza de ${teamName}`, description: 'Una creación única.' };
  }
};
