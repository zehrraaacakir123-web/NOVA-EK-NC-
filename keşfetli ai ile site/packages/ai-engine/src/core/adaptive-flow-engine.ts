import { InterventionType, UserLearningProfile } from "../../types";

/**
 * ADAPTIVE FLOW ENGINE: Core Karar Algoritması
 * Kullanıcının Puanı, Dwell Time'ı ve Konu Aşinalığı alınarak
 * Sıradaki Post'un yerine bir Müdahale Enjekte edilip edilmeyeceğini hesaplar.
 */

interface FlowContext {
  topic: string;
  dwellTimeMs: number;
  recentFailsInRow: number;
  timeSinceLastInterventionMs: number;
  isScrollingFast: boolean;
}

interface FlowDecision {
  shouldInject: boolean;
  type: InterventionType;
  difficultyModifier: number; // 0.5 (Kolay) - 1.5 (Zorlu)
  reasonToAdminLog: string;
}

export class AdaptiveFlowEngine {
  private readonly COOL_DOWN_PERIOD_MS = 120000; // 2 dakika boyunca rahat bırak (Akış Koruması)

  public evaluateAction(profile: UserLearningProfile, ctx: FlowContext): FlowDecision {
    
    // 1. Akış Koruması (Boğma Yasası)
    if (ctx.timeSinceLastInterventionMs < this.COOL_DOWN_PERIOD_MS) {
      return { shouldInject: false, type: 'NONE', difficultyModifier: 1, reasonToAdminLog: 'Cool-down aktif. Sessiz kal.' };
    }

    // 2. Tehlikeli Durum (Doom Scrolling)
    if (ctx.isScrollingFast) {
      if (profile.currentMood !== 'BORED') {
        // Kullanıcı sıkılmış. Oku/Geç (Dopamin Hazzı) modunda.
        // Araya yumuşak bir oyun koyarak ritmini yavaşlat.
        return { shouldInject: true, type: 'MINI_GAME', difficultyModifier: 0.7, reasonToAdminLog: 'Doom-scrolling tespiti. Ritim yavaşlatıcı mini oyun.' };
      }
    }

    // 3. Matematiksel Müdahale İhtiyacı Skoru (Intervention Need Score - INS)
    const mastery = profile.masteryLevels[ctx.topic] || 0;
    const dwellPenalty = ctx.dwellTimeMs > 6000 ? 30 : 0; // 6 Saniyeden fazla durdu mu?
    const failPenalty = ctx.recentFailsInRow * 15; // Peş peşe hata yaptıysa

    const INS = dwellPenalty + failPenalty + (100 - mastery) * 0.2; // Ustaysa ihtiyaç skoru düşer

    // INS Karar Ağacı
    if (INS > 70) {
      // Çok zorlanıyor veya çok başarısız. Pratik gerek!
      return { 
        shouldInject: true, 
        type: 'HINT', 
        difficultyModifier: 0.5, // Zorlandığı için en basit Hint'i ver. Başaramayacağı quiz sorup demoralize etme.
        reasonToAdminLog: `INS=${INS}: Kritik seviyede takılma (Dwell & Fails). Temel Hint (Açıklama) modu.` 
      };
    }

    if (INS > 40) {
      // Hatırlatma zamanı gelmiş. Veya kısmen okumuş.
      return {
        shouldInject: true,
        type: 'QUIZ',
        difficultyModifier: mastery > 50 ? 1.2 : 0.8, // Biliyorsa quizi zorlaştır, bilmiyorsa kolaylaştır.
        reasonToAdminLog: `INS=${INS}: Normal aralık. Spaced repetition için Adaptive Quiz.`
      }
    }

    // INS < 40 -> Durum iyi, flowu bozma
    return { shouldInject: false, type: 'NONE', difficultyModifier: 1, reasonToAdminLog: `INS=${INS}: Akışta. Müdahale gerekmiyor.` };
  }
}
