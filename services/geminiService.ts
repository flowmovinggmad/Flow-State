
import { GoogleGenAI } from "@google/genai";
import { TimerMode } from "../types";

const getSystemInstruction = (mode: TimerMode) => {
  switch (mode) {
    case TimerMode.WORK:
      return "You are a helpful productivity coach. Provide a very short, punchy, one-sentence motivational quote to help the user focus. Do not use quotes around the sentence.";
    case TimerMode.SHORT_BREAK:
      return "You are a wellness coach. Provide a very short, one-sentence instruction for a quick 5-minute desk stretch or eye relaxation exercise. Do not use quotes.";
    case TimerMode.LONG_BREAK:
      return "You are a mindfulness guide. Provide a short, calming thought or deep breathing instruction for a 15-minute break. Do not use quotes.";
    default:
      return "Provide a positive thought.";
  }
};

export const fetchSmartQuote = async (mode: TimerMode): Promise<string> => {
  try {
    // Safety check: ensure process is defined before accessing it to prevent browser crashes
    const apiKey = (typeof process !== 'undefined' && process.env) ? process.env.API_KEY : null;
    
    if (!apiKey) {
      console.warn("API Key not found. Please add API_KEY to your environment variables.");
      return "Focus on the present moment.";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Give me a tip for ${mode.toLowerCase().replace('_', ' ')}.`,
      config: {
        systemInstruction: getSystemInstruction(mode),
        temperature: 0.7,
        maxOutputTokens: 50,
      }
    });

    return response.text ? response.text.trim() : "Stay consistent.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Breathe in, breathe out.";
  }
};
