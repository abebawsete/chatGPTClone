import { GoogleGenAI } from "@google/genai";
if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is missing");
}
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});
const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
export const generateAIResponse = async (history) => {
  const contents = history.map((message) => ({
    role: message.role === "assistant" ? "model" : "user",
    parts: [{ text: message.content }],
  }));

  const response = await ai.models.generateContent({
    model: MODEL,
    contents,
    config: {
      systemInstruction:
        "You are a helpful AI assistant. Give clear, accurate, and useful answers.",
      temperature: 0.7,
    },
  });

  const answer = response.text;

  if (!answer) {
    throw new Error("The AI returned an empty response");
  }

  return answer;
};
