import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT } from "./systemPrompt";
import type { ChatHistory } from "@/types/chat";

function getAI() {
  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
}

export async function* streamChatResponse(
  message: string,
  history: ChatHistory[]
) {
  const ai = getAI();
  const chat = ai.chats.create({
    model: "gemini-2.5-flash",
    history: history.map((h) => ({
      role: h.role,
      parts: h.parts,
    })),
    config: {
      systemInstruction: SYSTEM_PROMPT,
    },
  });

  const response = await chat.sendMessageStream({ message });

  for await (const chunk of response) {
    const text = chunk.text;
    if (text) {
      yield text;
    }
  }
}
