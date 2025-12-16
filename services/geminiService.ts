import { GoogleGenAI } from "@google/genai";

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateProductDescription = async (name: string, keywords: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `Write a compelling, high-energy marketing product description for a sneaker named "${name}". 
    Focus on these features/keywords: ${keywords}. 
    Keep it under 60 words. Use an exciting tone suitable for a premium athletic brand named "Dragon".`;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Description unavailable.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Could not generate description at this time.";
  }
};