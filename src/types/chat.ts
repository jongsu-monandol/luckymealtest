export interface Message {
  id: string;
  role: "user" | "bot";
  content: string;
  timestamp: number;
}

export interface ChatHistory {
  role: "user" | "model";
  parts: { text: string }[];
}

export interface ChatRequest {
  message: string;
  history: ChatHistory[];
}
