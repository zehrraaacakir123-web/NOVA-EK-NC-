import { ValidatedFeedItem, FeedResponseSchema } from '@/core/validation/feed.schema';

/**
 * PRODUCTION NOT:
 * Bu servis gerçek API'ye bağlandığı zaman, fetch ile gelen JSON doğrudan
 * Zod şemasından geçirilir (parse). Eğer beklenen payload hatalıysa (Örn: trustScore eksikse)
 * UI'da silent fail yerine ZodError fırlatır ve ErrorBoundary'de yakalanır.
 * "Sahte veri ve manipülasyon" girişi engellenmiş olur.
 */

export async function getFeed(locale: string = 'tr'): Promise<ValidatedFeedItem[]> {
  // Simulated Network Latency
  await new Promise((resolve) => setTimeout(resolve, 300));

  const mockResponse = [
    {
      id: "123e4567-e89b-12d3-a456-426614174000",
      type: "POST",
      authorId: "user-abc",
      topicTag: "react_hooks",
      payload: { 
        text: "React'ta referanslar ve useMemo/useCallback farkları.",
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      trustScore: 98,    // Saf kullanıcı girdisi
      confidence: 100,   // AI üretmediği için
      isVerified: true,
      provenance: "USER",
    },
    {
      id: "123e4567-e89b-12d3-a456-426614174001",
      type: "QUIZ",
      authorId: "ai-system",
      topicTag: "react_hooks",
      payload: { 
        text: "Bir fonksiyonu memory'de önbelleklemek için hangi Hook kullanılır?",
        options: ["useState", "useRef", "useCallback", "useEffect"],
        answerIndex: 2
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      trustScore: 100,
      confidence: 95,    // AI %95 emin.
      isVerified: false, // Henüz admin onayından geçmemiş
      provenance: "AI_GENERATED",
    }
  ];

  try {
    // 🛡️ Data Validation (Yalnızca schema'dan geçen data döner)
    const validData = FeedResponseSchema.parse(mockResponse);
    return validData;
  } catch (error) {
    console.error("[VALIDATION ERROR in getFeed]", error);
    throw new Error('Geçersiz veri modeli. Veri bot manipülasyonu ya da eksik payload içeriyor olabilir.');
  }
}
