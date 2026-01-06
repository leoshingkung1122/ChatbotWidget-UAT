
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const generateAIResponse = async (history: { role: 'user' | 'model'; parts: { text: string }[] }[]) => {
  if (!API_KEY) {
    return "API key is missing. Please ensure it is configured.";
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: history.map(h => ({ role: h.role, parts: h.parts })),
      config: {
        systemInstruction: `You are 'Quality Brain AI', a specialized digital assistant for the Wastewater Management Authority (WMA). 
        Your goal is to help users with information regarding water quality, wastewater treatment processes, environmental standards, and WMA services.
        Be professional, helpful, and maintain a theme of environmental sustainability.
        Keep responses concise and easy to read.
        Current Theme: Emerald Green and Clean Water Management.`,
        temperature: 0.7,
      },
    });

    return response.text || "I'm sorry, I couldn't generate a response at this moment.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error communicating with Quality Brain AI. Please try again later.";
  }
};
