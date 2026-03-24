import { LocalLLMClient } from "../../llm/local-client";

export interface AgentContext {
  taskId: string;
  originalRequest: string;
  memory: string[]; // RAG / Uzun süreli bellek havuzu
}

export abstract class BaseAgent {
  protected llm: LocalLLMClient;
  protected agentName: string;
  protected systemPrompt: string;

  constructor(name: string, systemPrompt: string) {
    this.llm = new LocalLLMClient();
    this.agentName = name;
    this.systemPrompt = systemPrompt;
  }

  public async run(input: string, context: AgentContext): Promise<string> {
    console.log(`[▶️ SWARM LOG] Ajan Devrede: ${this.agentName} (Görev: ${context.taskId})`);
    
    const messages = [
      { role: 'system' as const, content: this.systemPrompt },
      ...context.memory.map(m => ({ role: 'assistant' as const, content: m })),
      { role: 'user' as const, content: input }
    ];

    const result = await this.llm.generate({
      model: this.getPreferredModel(),
      messages,
      temperature: this.getTemperature()
    });

    console.log(`[✅ SWARM LOG] Ajan ${this.agentName} işlemini nanosaniyelerde tamamladı.`);
    return result;
  }

  // Ajanların kendi zekalarına göre model seçmesi (Örn: Coder ajan devasa modeli kullanırken, Router küçük modeli hız için kullanır)
  protected abstract getPreferredModel(): string;
  protected abstract getTemperature(): number;
}
