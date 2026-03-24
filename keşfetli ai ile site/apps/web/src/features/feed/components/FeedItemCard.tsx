"use client";

import { ValidatedFeedItem } from '@/core/validation/feed.schema';
import { useState } from 'react';

/**
 * Tek Sorumluluk Prensibi (SRP): 
 * Bu bileşen SADECE eline gelen Feed item'ı çizer. 
 * API çağırmaz, Zod validasyonu yapmaz. Tip güvenlidir (ValidatedFeedItem).
 */

export function FeedItemCard({ item }: { item: ValidatedFeedItem }) {
  const [answered, setAnswered] = useState(false);

  return (
    <article className="bg-white dark:bg-zinc-800 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-700 shadow-sm relative overflow-hidden flex flex-col gap-4">
      {/* Risk / Güven Skor Arayüzü (Admin/QA için görünür yapılabilir) */}
      <div className="absolute top-2 right-4 flex items-center gap-2 text-xs text-zinc-400">
        <span className={item.confidence < 80 ? 'text-red-500 font-bold' : ''}>
           {item.provenance === 'AI_GENERATED' ? `AI Confidence: ${item.confidence}%` : `Trust Score: ${item.trustScore}/100`}
        </span>
        {!item.isVerified && (
          <span className="bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-200 px-2 rounded-full hidden md:inline-block">
            Unverified
          </span>
        )}
      </div>

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-500"></div>
        <div>
          <h3 className="font-semibold text-sm">@{item.authorId}</h3>
          <p className="text-xs text-zinc-500 uppercase flex gap-1 items-center">
            {item.type} • {item.topicTag}
            {item.type === 'QUIZ' && ' 🧠'}
          </p>
        </div>
      </div>

      <div className="text-base text-zinc-800 dark:text-zinc-200 leading-relaxed">
        {item.payload.title && <h2 className="font-bold text-lg mb-1">{item.payload.title}</h2>}
        <p>{item.payload.text}</p>
      </div>

      {item.type === 'QUIZ' && item.payload.options && !answered && (
        <div className="flex flex-col gap-2 mt-2">
          {item.payload.options.map((opt, idx) => (
            <button 
              key={idx}
              onClick={() => setAnswered(true)}
              className="px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-xl text-left text-sm hover:bg-zinc-50 dark:hover:bg-zinc-700 transition"
            >
              {opt}
            </button>
          ))}
        </div>
      )}

      {answered && (
        <div className="bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-xl p-3 text-sm text-center font-semibold">
          Cavabın kaydedildi! Öğrenme grafiği güncellendi.
        </div>
      )}
    </article>
  );
}
