import { UserLearningProfile } from "../../types";

/**
 * AI COACH BEHAVIOR MODEL
 * Koç'un doğrudan kullanıcıya mesaj attığı (veya chat'i titreterek açtığı) Otonom sistem.
 * Klasik bir RAG tabanlı Bot değildir. Kullanıcının ruh halini (Mood) parametre olarak alır.
 */

export interface CoachAction {
  triggerNotification: boolean;
  message: string;
  suggestedPlan: string[];
}

export class AICoachSystem {
  
  public analyzeUserSession(profile: UserLearningProfile, todayFails: number, todayScore: number): CoachAction | null {
    // 1. Zayıflık Motivasyonu (Kullanıcı Demo-ralize mi?)
    if (todayFails >= 3 && profile.currentMood === 'STRUGGLING') {
      return {
        triggerNotification: true, // Paneli kendiliğinden aç
        message: "Bugün özellikle JavaScript döngülerinde (Loops) zorlandığını fark ettim. Unutma, en tecrübeli yazılımcılar bile burada hata yapabilir. Bu konuyu yavaşça oturtmak için sana 3 kolay adımdan oluşan bir mini plan hazırladım. Başlayalım mı?",
        suggestedPlan: [
          "[Kolay] For-loop anatomisi (Flashcard)",
          "[Orta] Basit array yazdırma (Quiz)",
          "[Oyun] Döngülerle Mario'yu zıplatma (Mini Game)"
        ]
      };
    }

    // 2. Başarı Övücüsü (Gamification)
    if (todayScore > 100 && profile.currentMood === 'FLOW') {
      return {
        triggerNotification: false, // Rahatsız etme, sadece Notification ikonuna kırmızı nokta koy
        message: "Muazzam bir akıştasın! 🔥 Bugün 100 puan barajını aştığın için React Rendering mekanizması gibi daha derin (Advanced) konuların kilidini açtım. İstediğin zaman deneyebilirsin.",
        suggestedPlan: []
      };
    }

    // 3. Pasif Durum (Rahatsız etme)
    return null;
  }
}
