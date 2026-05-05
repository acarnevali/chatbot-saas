import { FastifyInstance } from "fastify";
import { ChatService } from "./chat.service";
import { LLMService } from "../../infra/llm/llm.service";
import { FakeProvider } from "../../infra/llm/providers/fake.provider";

const llmService = new LLMService(new FakeProvider());
const chatService = new ChatService(llmService);

export async function chatRoutes(app: FastifyInstance) {
  app.post("/chat", async (request, reply) => {
    const body = request.body as {
      conversationId: string;
      message: string;
    };

    const response = await chatService.handleMessage(
      body.conversationId,
      body.message,
    );

    return { reply: response };
  });

  app.get("/chat/:conversationId", async (request) => {
    const { conversationId } = request.params as any;

    return chatService.getHistory(conversationId);
  });
}
