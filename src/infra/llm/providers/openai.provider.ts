import OpenAI from "openai";
import { LLMProvider } from "../llm.interface";
import { ChatMessage } from "../../../modules/chat/chat.types";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export class OpenAIProvider implements LLMProvider {
  async generate(messages: ChatMessage[]): Promise<string> {
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    });

    return response.choices[0].message.content || "";
  }
}
