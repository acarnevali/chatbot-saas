import { ChatMessage } from "../../modules/chat/chat.types";

export interface LLMProvider {
  generate(messages: ChatMessage[]): Promise<string>;
}
