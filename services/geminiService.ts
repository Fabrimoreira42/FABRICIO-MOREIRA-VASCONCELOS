
import { GoogleGenAI, Type } from "@google/genai";

// Fix: Always use process.env.API_KEY for initialization as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getDiagnosticHelp = async (logData: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `As a remote support AI, analyze this system log and provide potential causes and solutions: \n\n${logData}`,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to analyze logs. Please check your connection.";
  }
};
