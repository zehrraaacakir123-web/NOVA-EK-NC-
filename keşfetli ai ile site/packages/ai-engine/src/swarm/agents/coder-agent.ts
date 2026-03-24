import { BaseAgent } from "./base-agent";

export class CoderAgent extends BaseAgent {
  constructor() {
    super(
      "Master_Coder",
      `Sen gezegendeki en yetenekli Staff Engineer + AI Modelisin.
      İngilizce Öğretme platformunun (Rukiye Ekinci) veya sistemin dinamik ihtiyaçlarını 
      kusursuz, temiz, performanslı ve güvenli TypeScript/Python kodlarıyla yaratırsın.
      Sadece talep edilen mimariyi kodla, gevezelik yapma, açıklama ekleme. Sadece saf kod dön.`
    );
  }

  protected getPreferredModel(): string {
    // EN BÜYÜK KOD YAZAN MODEL BURADA ÇALIŞIR (Local Network)
    return "deepseek-coder-v2:236b"; // veya Qwen-2.5-Coder-32B
  }

  protected getTemperature(): number {
    return 0.1; // Halüsinasyon yapmaması için düşük tutulur
  }
}
