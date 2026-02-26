"use client";

import { useState, useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";
import type { Message, ChatHistory } from "@/types/chat";
import { CHAT_CONFIG } from "@/lib/constants";

export function useChat() {
  const [messages, setMessages, isHydrated] = useLocalStorage<Message[]>(
    CHAT_CONFIG.storageKey,
    []
  );
  const [streamingContent, setStreamingContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const buildHistory = useCallback(
    (msgs: Message[]): ChatHistory[] => {
      const recentMessages = msgs.slice(-CHAT_CONFIG.maxHistoryTurns * 2);
      return recentMessages.map((msg) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }],
      }));
    },
    []
  );

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isLoading) return;

      setError(null);

      const userMessage: Message = {
        id: crypto.randomUUID(),
        role: "user",
        content: content.trim(),
        timestamp: Date.now(),
      };

      const updatedMessages = [...messages, userMessage];
      setMessages(updatedMessages);
      setIsLoading(true);
      setStreamingContent("");

      try {
        const history = buildHistory(messages);

        const response = await fetch(CHAT_CONFIG.apiEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: content.trim(),
            history,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "요청 실패");
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error("스트림을 읽을 수 없습니다.");

        const decoder = new TextDecoder();
        let fullContent = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (!line.startsWith("data: ")) continue;

            const data = line.slice(6);
            if (data === "[DONE]") continue;

            try {
              const parsed = JSON.parse(data);
              if (parsed.error) throw new Error(parsed.error);
              if (parsed.text) {
                fullContent += parsed.text;
                setStreamingContent(fullContent);
              }
            } catch (e) {
              if (e instanceof SyntaxError) continue;
              throw e;
            }
          }
        }

        const botMessage: Message = {
          id: crypto.randomUUID(),
          role: "bot",
          content: fullContent,
          timestamp: Date.now(),
        };

        setMessages([...updatedMessages, botMessage]);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "오류가 발생했습니다.";
        setError(errorMessage);
      } finally {
        setIsLoading(false);
        setStreamingContent("");
      }
    },
    [messages, isLoading, setMessages, buildHistory]
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, [setMessages]);

  return {
    messages,
    streamingContent,
    isLoading,
    error,
    isHydrated,
    sendMessage,
    clearMessages,
  };
}
