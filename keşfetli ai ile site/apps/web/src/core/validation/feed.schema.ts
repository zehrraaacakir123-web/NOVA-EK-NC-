import { z } from 'zod';

/**
 * Zod ile çalışma zamanında veriyi doğrularız. (Runtime Validation).
 * API'den gelen veriler bu şemadan geçer. Manipüle edilmiş eksik JSON'lar patlar.
 */

export const ContentTypeSchema = z.enum(['POST', 'ARTICLE', 'QUIZ', 'VIDEO', 'CODE_SNIPPET']);
export const ProvenanceSchema = z.enum(['USER', 'AI_GENERATED', 'ADMIN', 'SYSTEM']);

export const FeedItemSchema = z.object({
  id: z.string().uuid(),
  type: ContentTypeSchema,
  authorId: z.string(),
  topicTag: z.string().min(2),
  
  // Validation Focus: Payload Type'a göre zorunlu alanlar değişebilir.
  payload: z.object({
    title: z.string().optional(),
    text: z.string().min(5).optional(),
    options: z.array(z.string()).optional(),
    answerIndex: z.number().int().optional(),
    codeLanguage: z.string().optional(),
  }),

  // Audit Fields (Zorunlu)
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  trustScore: z.number().min(0).max(100),
  confidence: z.number().min(0).max(100),
  isVerified: z.boolean(),
  provenance: ProvenanceSchema,
});

// API response list validate schema
export const FeedResponseSchema = z.array(FeedItemSchema);

// TypeScript tiplerini Zod'dan çıkarma
export type ValidatedFeedItem = z.infer<typeof FeedItemSchema>;
