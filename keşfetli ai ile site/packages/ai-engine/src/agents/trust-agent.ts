import { AIResponsePayload, UserLearningProfile } from '../types';

/**
 * EN KRİTİK AGENT: Trust & Safety Agent
 * Sistemin sahte veri, bot, veya AI halüsinasyonuna karşı savunma katmanı.
 * LLM tabanlı bir Guardian (Self-Reflection) ve kural tabanlı bir filtre karışımıdır.
 */
export class TrustAgent {
  
  /**
   * 1. Check for Bot/Anomaly in Profiling Data (Input Guard)
   */
  public validateUserInputTrust(profile: UserLearningProfile, eventSpeed: number): boolean {
    if (profile.trustScore < 20) {
      console.warn(`[TRUST AGENT] Kullanıcı ${profile.userId} güven skoru çok düşük. Otonom bot şüphesi.`);
      return false; // Etkileşimler öğrenime dahil edilmez, müdahale üretilmez.
    }
    
    // İmkansız hız kontrolü (Sybil/Script korması)
    if (eventSpeed < 100) {
      console.warn(`[TRUST AGENT] İnsanüstü hız tespit edildi (${eventSpeed}ms).`);
      return false;
    }

    return true;
  }

  /**
   * 2. Check the Generated Content (Output Guard)
   * İçerik Üretici Agent'tan çıkan quiz gerçekten güvenli mi?
   */
  public verifyGeneratedContent(draftPayload: AIResponsePayload, systemStrictness: number = 85): AIResponsePayload | null {
    // 1. Confidence Eşik Kontrolü
    if (draftPayload.confidence < systemStrictness) {
      console.warn(`[TRUST AGENT] AI kendine güvenmiyor (${draftPayload.confidence} < ${systemStrictness}). İçerik reddedildi.`);
      return null;
    }

    // 2. Hallucination Check (Örn: Model kendi kendine 'Hallucination: true' flagi üretmişse yakala)
    if (!draftPayload.isHallucinationFree) {
      console.error(`[TRUST AGENT] Halüsinasyon tespit edildi! Zararlı payload imha ediliyor.`);
      return null;
    }

    // 3. İçerik zehirli mi (Toxicity check) ve RegExp pattern checkleri bura da yapılabilir.
    
    return draftPayload; // Güvenli
  }
}
