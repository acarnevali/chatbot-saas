import { ChatMessage } from "./chat.types";
import { buildContext } from "./context.builder";
import { LLMService } from "../../infra/llm/llm.service";
import { parseLLMResponse } from "./action.parser";
import { executeAction } from "./action.executor";

const conversations = new Map<string, ChatMessage[]>();

export class ChatService {
  constructor(private llmService: LLMService) {}

  async handleMessage(conversationId: string, message: string) {
    const history = conversations.get(conversationId) || [];

    const context = buildContext(history, message);

    const raw = await this.llmService.generate(context);

    const parsed = parseLLMResponse(raw);

    if (parsed.action) {
      await executeAction(parsed.action, parsed.params);
    }

    const replyText = parsed.text;
    const userMessage: ChatMessage = {
      role: "user",
      content: message,
    };

    const assistantMessage: ChatMessage = {
      role: "assistant",
      content: replyText,
    };

    const updatedHistory = [...history, userMessage, assistantMessage];

    conversations.set(conversationId, updatedHistory);

    return replyText;
  }

  getHistory(conversationId: string) {
    return conversations.get(conversationId) || [];
  }
}
