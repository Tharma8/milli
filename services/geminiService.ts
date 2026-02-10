
import { GoogleGenAI, Type } from "@google/genai";
import { AIInsight } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getMarketInsights = async (marketData: string): Promise<AIInsight[]> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze this market data and provide 3 key insights: ${marketData}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            topic: { type: Type.STRING },
            summary: { type: Type.STRING },
            action: { type: Type.STRING },
            riskLevel: { type: Type.STRING },
          },
          required: ["topic", "summary", "action", "riskLevel"],
        },
      },
    },
  });

  try {
    // Fixed: The text content is accessed via a property, not a method.
    return JSON.parse(response.text.trim());
  } catch (e) {
    console.error("Failed to parse AI insights", e);
    return [];
  }
};

export const chatWithAssistant = async (message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  // Fixed: Replaced incorrect Chat initialization with direct ai.models.generateContent call.
  // The system instruction is provided within the config object.
  const result = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [...history, { role: 'user', parts: [{ text: message }] }],
      config: {
        systemInstruction: 'You are the MILLS BTC AI assistant. You help users understand blockchain, bitcoin, and their portfolio. Be professional, concise, and helpful.',
      },
  });

  // Fixed: The text content is accessed via a property.
  return result.text;
};
