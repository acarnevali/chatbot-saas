import { LLMProvider } from "../llm.interface";
import { ChatMessage } from "../../../modules/chat/chat.types";

export class FakeProvider {
  async generate() {
    return JSON.stringify({
      text: "Lead criado com sucesso!",
      action: "create_lead",
      params: { name: "Amanda" },
    });
  }
}
