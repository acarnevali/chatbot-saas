type LLMResponse = {
  text: string;
  action?: string;
  params?: Record<string, any>;
};

export function parseLLMResponse(raw: string) {
  try {
    const json = JSON.parse(raw);

    return {
      text: json.text || "",
      action: json.action || null,
      params: json.params || null,
    };
  } catch (err) {
    console.error("Erro ao parsear resposta do LLM:", raw);

    return {
      text: raw,
      action: null,
      params: null,
    };
  }
}
