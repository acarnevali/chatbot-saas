import Fastify from "fastify";
import { chatRoutes } from "./modules/chat/chat.controller";

export function buildApp() {
  const app = Fastify({
    logger: true,
  });

  app.get("/health", async () => {
    return { status: "ok" };
  });

  app.register(chatRoutes);

  return app;
}
