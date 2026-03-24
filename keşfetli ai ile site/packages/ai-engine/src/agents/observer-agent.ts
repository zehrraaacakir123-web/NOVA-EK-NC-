import { RawInteraction, UserLearningProfile } from '../types';

/**
 * OBSERVER AGENT
 * Feed'den akan ham saniye/dwell/skip verilerini temizler ve mantıklı durumlara çevirir.
 * "Kullanıcı 8 saniye React Hook'unda takıldı" verisini üretir.
 */
export class ObserverAgent {
  
  public processRawInteractions(rawEvents: RawInteraction[]): RawInteraction[] {
    // 1. Gürültüyü (Noise) filtrele: 50ms'den kısa gösterimler anlamsızdır (Kazara scroll).
    const validEvents = rawEvents.filter(e => e.dwellTimeMs >= 500);

    // 2. Anomali Sınırlandırması: Bir postta unutulup 5 saat telefon açık kaldıysa (Max threshold).
    const normalizedEvents = validEvents.map(e => ({
      ...e,
      dwellTimeMs: Math.min(e.dwellTimeMs, 120000) // Maks 120 saniye kabul et (Uyku modu koruması)
    }));

    // 3. (Özetleme veya Queue'ya atma işlemleri...)
    return normalizedEvents;
  }

  public detectStruggle(event: RawInteraction): boolean {
    // Eğer bir konuda normalden (x3) uzun kaldıysa veya sürekli başa sardıysa
    return event.dwellTimeMs > 4000 && event.skips === 0;
  }
}
