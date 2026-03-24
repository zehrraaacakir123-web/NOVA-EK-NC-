import { UserLearningProfile, InterventionType } from '../types';

/**
 * INTERVENTION DECIDER AGENT
 * Kullanıcı seviyesine, son durumuna ve zayıflığa (Gap) bakarak HANGİ 
 * müdahale formatını uygulayacağımıza (veya hiç müdahale atmayacağımıza) karar verir.
 */
export class InterventionDeciderAgent {
  
  public decide(profile: UserLearningProfile, topic: string, timeSinceLastIntervention: number): InterventionType {
    
    // 1. Kullanıcıyı boğma kuralı (Cool-down check)
    if (timeSinceLastIntervention < 120000) { // 2 dakikadan az olduysa müdahale etme
      console.log(`[DECIDER AGENT] Sessiz kal. Kullanıcıyı boğmak istemiyoruz.`);
      return 'NONE';
    }

    // 2. Kullanıcı çok sıkıldıysa veya zorlandıysa
    if (profile.currentMood === 'BORED' || profile.currentMood === 'STRUGGLING') {
      const mastery = profile.masteryLevels[topic] || 0;
      
      // Çok zorlanıyorsa basit bir ipucu at
      if (mastery < 30) return 'HINT';
      
      // Ustaysa ama sıkıldıysa eğlenceli hale getir (Mini Boss / Mini Game)
      if (mastery >= 70) return 'MINI_GAME';
    }

    // 3. Varsayılan öğrenme mekanizması (Spaced Repetition test)
    return 'QUIZ';
  }
}
