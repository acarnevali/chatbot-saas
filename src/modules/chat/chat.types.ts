export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export type ChatRequest = {
  conversationId: string;
  message: string;
};

export type ChatResponse = {
  reply: string;
};
