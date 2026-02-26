"use client";

export default function TypingIndicator() {
  return (
    <div className="flex items-start gap-2 px-4 mb-3">
      <img
        src="/images/bot-avatar.svg"
        alt="봇"
        className="w-9 h-9 rounded-full flex-shrink-0"
      />
      <div>
        <span className="text-xs text-gray-600 font-medium ml-1 mb-1 block">
          개발의신
        </span>
        <div className="bg-white rounded-xl rounded-tl-none px-4 py-3 shadow-sm">
          <div className="flex gap-1.5">
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0ms]" />
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
          </div>
        </div>
      </div>
    </div>
  );
}
