"use client";

import { useChat } from "@/hooks/useChat";
import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";

export default function ChatRoom() {
  const {
    messages,
    streamingContent,
    isLoading,
    error,
    isHydrated,
    sendMessage,
    clearMessages,
  } = useChat();

  if (!isHydrated) {
    return (
      <div className="flex items-center justify-center h-dvh bg-[#B2DFDB]">
        <div className="w-8 h-8 border-3 border-gray-300 border-t-gray-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-dvh max-w-[480px] mx-auto bg-[#B2DFDB] shadow-2xl">
      <ChatHeader onClear={clearMessages} />
      <ChatMessages
        messages={messages}
        streamingContent={streamingContent}
        isLoading={isLoading}
        error={error}
      />
      <ChatInput onSend={sendMessage} disabled={isLoading} />
    </div>
  );
}
