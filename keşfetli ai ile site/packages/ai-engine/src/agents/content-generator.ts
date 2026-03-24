import { AIResponsePayload, InterventionType } from '../types';

/**
 * CONTENT GENERATOR AGENT
 * (Bu katman Gerçekte OpenAI / Anthropic / Llama RAG API çağrılarını yapar)
 * Kendisine gelen şablona göre, RAG sistemindeki saf metinlerden Quiz/Oyun türetir.
 */
export class ContentGeneratorAgent {
  
  public async generate(topic: string, format: InterventionType, masteryLevel: number): Promise<AIResponsePayload> {
    console.log(`[GENERATOR AGENT] Prompting LLM for: ${topic}, Format: ${format}, Difficulty: ${masteryLevel}`);
    
    // YALANCI BİR API ÇAĞRISI MOCK (Latent call simülasyonu)
    await new Promise(res => setTimeout(res, 500));

    // Sahte bir LLM Hallucinated (Bozuk) dönüş simülasyonu kurgusu
    // Bazen LLM modelleri çok düşük güvenlikli veya halüsinasyon içeren bilgi döner.
    const isHallucinating = Math.random() > 0.9; // %10 ihtimalle model saçmalasın

    return {
      type: format,
      content: `[Oluşturulan Sistem Yanıtı: ${topic} hakkında ${format}...]`,
      confidence: isHallucinating ? 65 : 98, // 65 = Düşük Puan. TrustAgent bunu reddetmeli.
      isHallucinationFree: !isHallucinating
    };
  }
}
