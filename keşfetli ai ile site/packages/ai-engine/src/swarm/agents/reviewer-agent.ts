import { BaseAgent } from "./base-agent";

/**
 * REVIEWER AGENT (SIRTIMIZI YASLADIĞIMIZ ANA GÜÇ)
 * Claude veya GPT-4'ün ilk seferde hata yapma ihtimali vardır. 
 * Bu ajan, üretilen koda acımasızca eleştirmenlik yapar, edge caseleri bulur.
 * Kendi içimizde Otonom Hata Düzeltme (Self-Correction) Loop'unu yaratırız.
 */
export class ReviewerAgent extends BaseAgent {
  constructor() {
    super(
      "Cruel_QA_Reviewer",
      `Sen acımasız, detaycı ve paranoyak bir Principal Security & QA Engineersin.
      Sana gelen kodu adım adım oku. 
      - Memory leak (hafıza sızıntısı) var mı?
      - XSS/SQL Injection açığı var mı?
      - O(n^2) gereksiz karmaşıklık var mı?
      Eğer hata bulursan, dümdüz "REJECT:" yaz ve nedenini açıkla.
      Eğer kusursuzsa sadece "APPROVE_100" yaz.`
    );
  }

  protected getPreferredModel(): string {
    return "llama3.1:70b"; // Analitik düşünme, muhakeme (Reasoning) için devasa model
  }

  protected getTemperature(): number {
    return 0.0;
  }
}
