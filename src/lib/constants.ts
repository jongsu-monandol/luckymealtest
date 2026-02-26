export const COLORS = {
  chatBackground: "#B2DFDB",
  headerBackground: "#3B3B3B",
  headerText: "#FFFFFF",
  botBubble: "#FFFFFF",
  userBubble: "#FEE500",
  inputBarBackground: "#F5F5F5",
  timestamp: "#999999",
  sendButton: "#FEE500",
} as const;

export const CHAT_CONFIG = {
  botName: "개발의신",
  storageKey: "devgod-chat-messages",
  maxHistoryTurns: 20,
  apiEndpoint: "/api/chat",
} as const;
