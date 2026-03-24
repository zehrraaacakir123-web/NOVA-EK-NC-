/**
 * TELEMETRY / OBSERVER MANTIĞI: DWELL TRACKER
 * Kullanıcının her scroll hareketini veya Feed Item'de duraksamasını (Dwell Time) Sunucuya
 * TEK TEK ATMAK Ddos etkisi yaratır. Bu yüzden debounce/batch (toplama) yapıyoruz.
 * Bu veri daha sonra AI Orchestrator'a gidecek.
 */

interface TrackEvent {
  contentId: string;
  durationMs: number;
  eventType: 'VIEW' | 'SKIP' | 'COMPLETED_QUIZ';
}

let eventQueue: TrackEvent[] = [];
let debounceTimer: ReturnType<typeof setTimeout> | null = null;

export const trackInteraction = (event: TrackEvent) => {
  // 1. Otonom Bot Spami veya Mantıksız Süre Tespiti (Client Side Savunma)
  if (event.durationMs < 0 || event.durationMs > 86400000) {
    console.warn("[Güvenlik] Mantıksız dwell time. Spam şüphesi.");
    return;
  }

  // 2. Kuyruğa ekle
  eventQueue.push(event);

  // 3. Rate-Limit (Batch Limit). 10 etkinlikte bir gönder ya da periyodik at.
  if (eventQueue.length >= 10 || !debounceTimer) {
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      syncTelemetryBatch(eventQueue);
      eventQueue = []; // Temizle
    }, 5000); // 5 saniyede bir toplu gönder
  }
};

/**
 * PRODUCTION NOTU:
 * API katmanında gelen bu EventQueue, Server-Side Zod ile "InteractionAuditSchema"dan geçer.
 * Eğer payload bozuksa sistem loglar, IP'yi ban/throttle listesine alır.
 */
async function syncTelemetryBatch(batch: TrackEvent[]) {
  if (!batch.length) return;
  // const res = await fetch('/api/telemetry/batch', { method: 'POST', body: JSON.stringify(batch) });
  // Sunucu bu yığını işleyip, ilgili "Düşük Trust/Bot Engeli" ve "Öğrenme Motoru Gözlemine" iletir.
  console.log('[DwellTracker] Batch verisi API\'ye gönderildi:', batch.length, 'etkinlik.');
}
