"use client";

import type { Message } from "@/types/chat";
import MarkdownRenderer from "./MarkdownRenderer";

function formatTime(timestamp: number): string {
  const date = new Date(timestamp);
  const hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const period = hours < 12 ? "오전" : "오후";
  const displayHour = hours % 12 || 12;
  return `${period} ${displayHour}:${minutes}`;
}

export default function ChatBubble({
  message,
  isStreaming,
}: {
  message: Message;
  isStreaming?: boolean;
}) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end px-4 mb-3">
        <div className="flex items-end gap-1.5 max-w-[75%]">
          <span className="text-[11px] text-gray-500 flex-shrink-0 mb-0.5">
            {formatTime(message.timestamp)}
          </span>
          <div className="relative bg-[#FEE500] rounded-xl rounded-tr-none px-3 py-2 shadow-sm">
            <p className="text-sm text-gray-900 whitespace-pre-wrap break-words">
              {message.content}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-2 px-4 mb-3">
      <img
        src="/images/bot-avatar.svg"
        alt="봇"
        className="w-9 h-9 rounded-full flex-shrink-0"
      />
      <div className="max-w-[75%]">
        <span className="text-xs text-gray-600 font-medium ml-1 mb-1 block">
          개발의신
        </span>
        <div className="flex items-end gap-1.5">
          <div className="relative bg-white rounded-xl rounded-tl-none px-3 py-2 shadow-sm overflow-hidden">
            <MarkdownRenderer content={message.content} />
            {isStreaming && (
              <span className="inline-block w-1 h-4 bg-gray-400 animate-pulse ml-0.5 align-middle" />
            )}
          </div>
          {!isStreaming && (
            <span className="text-[11px] text-gray-500 flex-shrink-0 mb-0.5">
              {formatTime(message.timestamp)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
