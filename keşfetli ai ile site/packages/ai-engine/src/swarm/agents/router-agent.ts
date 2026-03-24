import { BaseAgent } from "./base-agent";

export class RouterAgent extends BaseAgent {
  constructor() {
    super(
      "Router_Subconscious",
      `Sen SWARM'ın (Sürü Zekasının) Yönlendirme Lobusun (Router).
      Gelen isteği oku ve hangi ajanlara işi dağıtacağına karar ver. 
      Sadece JSON formatında hedefleri dön. Asla sohbet etme.
      Örn: { "route": "ARCHITECT_AND_CODER", "complexity": "HIGH" }
      `
    );
  }

  protected getPreferredModel(): string {
    return "llama3.1:8b"; // HIZ İÇİN KÜÇÜK MODEL (Lightning Fast)
  }

  protected getTemperature(): number {
    return 0.0; // Pürüzsüz deterministik hız
  }
}
