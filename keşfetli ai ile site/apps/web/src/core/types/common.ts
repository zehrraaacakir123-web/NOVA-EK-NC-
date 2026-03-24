/**
 * Sistemdeki evrensel modeller. Her bileşen/fonksiyon bu tipleri kullanır.
 * Güvensiz (any) kullanımından kaçınmak için Single Source of Truth görevindedir.
 */

// 1. Sistem Güveni & Provenance
export type ContentProvenance = 'USER' | 'AI_GENERATED' | 'ADMIN' | 'SYSTEM';

export interface AuditFields {
  createdAt: string;
  updatedAt: string;
  trustScore: number;       // Risk/Bot analizi skoru (0-100)
  confidence: number;       // AI'ın kendi ürettiği veriye duyduğu güven (0-100)
  isVerified: boolean;      // Moderasyondan geçti mi?
  provenance: ContentProvenance;
}

// 2. Kullanıcı Modeli
export type UserRole = 'USER' | 'MODERATOR' | 'ADMIN';

export interface User extends Pick<AuditFields, 'createdAt' | 'trustScore'> {
  id: string;
  email: string;
  role: UserRole;
  preferences: {
    language: string;       // i18n
    theme: 'dark' | 'light' | 'system';
  };
}

// 3. İçerik ve Feed Model
export type ContentType = 'POST' | 'ARTICLE' | 'QUIZ' | 'VIDEO' | 'CODE_SNIPPET';

export interface FeedItemData extends AuditFields {
  id: string;
  type: ContentType;
  authorId: string;
  topicTag: string;
  payload: {
    title?: string;
    text?: string;
    options?: string[];     // Eğer quiz ise
    answerIndex?: number;   // Eğer quiz ise
    codeLanguage?: string;  // Kod snippet ise
  };
}

// 4. Öğrenme Profili (Adaptif Motor İçin)
export interface LearningProfile {
  userId: string;
  masteryLevels: Record<string, number>; // Örn: { "react_hooks": 45, "python_loops": 90 }
  attentionSpan: number; // Avg dwell time before skip (ms)
}
