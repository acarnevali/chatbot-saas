import { systemPrompt } from "./system.prompt";
import { ChatMessage } from "./chat.types";

export function buildContext(history: ChatMessage[], input: string) {
  return [
    {
      role: "system",
      content: systemPrompt,
    },
    ...history,
    {
      role: "user",
      content: input,
    },
  ];
}
