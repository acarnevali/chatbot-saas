import { LLMProvider } from "./llm.interface";
import { ChatMessage } from "../../modules/chat/chat.types";

export class LLMService {
  constructor(private provider: LLMProvider) {}

  async generate(messages: ChatMessage[]): Promise<string> {
    return this.provider.generate(messages);
  }
}
