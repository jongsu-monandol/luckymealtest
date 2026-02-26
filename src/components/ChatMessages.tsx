"use client";

import { useEffect, useRef } from "react";
import type { Message } from "@/types/chat";
import ChatBubble from "./ChatBubble";
import TypingIndicator from "./TypingIndicator";

export default function ChatMessages({
  messages,
  streamingContent,
  isLoading,
  error,
}: {
  messages: Message[];
  streamingContent: string;
  isLoading: boolean;
  error: string | null;
}) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streamingContent, isLoading]);

  const streamingMessage: Message | null = streamingContent
    ? {
        id: "streaming",
        role: "bot",
        content: streamingContent,
        timestamp: Date.now(),
      }
    : null;

  return (
    <div className="flex-1 overflow-y-auto py-4 chat-scroll bg-[#B2DFDB]">
      {messages.length === 0 && !isLoading && (
        <div className="flex flex-col items-center justify-center h-full text-center px-8">
          <img
            src="/images/bot-avatar.svg"
            alt="개발의신"
            className="w-20 h-20 rounded-full mb-4"
          />
          <p className="text-gray-700 font-semibold text-lg mb-1">개발의신</p>
          <p className="text-gray-500 text-sm">
            안녕하세요! 개발 관련 질문을 해주세요.
            <br />
            코드, 아키텍처, 디버깅 등 무엇이든 도와드릴게요.
          </p>
        </div>
      )}

      {messages.map((message) => (
        <ChatBubble key={message.id} message={message} />
      ))}

      {streamingMessage && (
        <ChatBubble message={streamingMessage} isStreaming />
      )}

      {isLoading && !streamingContent && <TypingIndicator />}

      {error && (
        <div className="px-4 mb-3">
          <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-sm text-red-600">
            {error}
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
