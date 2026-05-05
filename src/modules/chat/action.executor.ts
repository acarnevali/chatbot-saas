type ActionHandler = (params: any) => Promise<void>;

const actions: Record<string, ActionHandler> = {
  async create_lead(params) {
    console.log("🔥 criando lead:", params);
  },
};

export async function executeAction(action: string, params: any) {
  const handler = actions[action];

  if (!handler) {
    console.warn(`Ação não encontrada: ${action}`);
    return;
  }

  await handler(params);
}
