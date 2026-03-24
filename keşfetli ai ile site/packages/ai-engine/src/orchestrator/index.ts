import { RawInteraction, UserLearningProfile, OrchestrationResult } from '../types';
import { TrustAgent } from '../agents/trust-agent';
import { ObserverAgent } from '../agents/observer-agent';
import { InterventionDeciderAgent } from '../agents/intervention-decider';
import { ContentGeneratorAgent } from '../agents/content-generator';

/**
 * THE AI ORCHESTRATOR (MERKEZİ BEYİN)
 * Bu sınıf diğer tüm bağımsız ajanları kordine eder.
 * Ajanlar birbirini doğrudan çağıramaz (Spaghetti AI önlenir).
 * Kararlar merkezde "Conflict Resolution" ile çözülür.
 */
export class Orchestrator {
  private trustAgent = new TrustAgent();
  private observerAgent = new ObserverAgent();
  private deciderAgent = new InterventionDeciderAgent();
  private generatorAgent = new ContentGeneratorAgent();

  public async evaluateFeedAction(
    event: RawInteraction, 
    profile: UserLearningProfile,
    timeSinceLastInterv: number
  ): Promise<OrchestrationResult> {
    
    console.log('\n--- [ORCHESTRATOR PIPELINE BAŞLADI] ---');
    
    // 1. TRUST KATMANI (Giriş) - Bot/Spam mı?
    if (!this.trustAgent.validateUserInputTrust(profile, event.dwellTimeMs)) {
      console.log(`[ORCHESTRATOR] İşlem iptal. Veri sahte veya güvenilmez (Script Bot vs).`);
      return { shouldIntervene: false, fallbackTriggered: false, reason: 'Low User Trust Score' };
    }

    // 2. OBSERVER KATMANI - Takılma/Zorlanma Var Mı?
    const isStruggling = this.observerAgent.detectStruggle(event);
    if (!isStruggling) {
      console.log(`[ORCHESTRATOR] Kullanıcı akışta. Takılma yok. Feed serbest.`);
      return { shouldIntervene: false, fallbackTriggered: false };
    }

    // 3. KARAR KATMANI - Ne Yapalım?
    const decision = this.deciderAgent.decide(profile, event.topicId, timeSinceLastInterv);
    if (decision === 'NONE') {
      return { shouldIntervene: false, fallbackTriggered: false, reason: 'Cool-down Period Active' };
    }

    // 4. GENERATOR KATMANI - Quiz/Görev Üret
    console.log(`[ORCHESTRATOR] Kullanıcı zorlandı. Üretim istendi: ${decision}`);
    const generatedPayload = await this.generatorAgent.generate(
      event.topicId, 
      decision, 
      profile.masteryLevels[event.topicId] || 0
    );

    // 5. SAFETY & TRUST KATMANI (Çıkış) - AI Doğru Mu Üretti?
    const verifiedPayload = this.trustAgent.verifyGeneratedContent(generatedPayload, 80);
    
    if (!verifiedPayload) {
      // LLM saçmaladı veya yanlış bilgi verdi (Confidence çok düşük).
      // Fallback: Statik ve risk taşımayan insan yapımı soruya dön (veya pas geç)
      console.error(`[ORCHESTRATOR] Karar: AI yanıtı güvensiz. SESSİZ FALLBACK TETİKLENDİ. (No Hallucination Allowed)`);
      return { shouldIntervene: false, fallbackTriggered: true, reason: 'AI Output Trust Failed' };
    }

    // 6. ONAY (UI'A BAS)
    console.log(`[ORCHESTRATOR] İşlem başarılı. Güvenli AI Kartı Feed'e gönderiliyor.`);
    return {
      shouldIntervene: true,
      interventionPayload: verifiedPayload,
      fallbackTriggered: false
    };
  }
}
