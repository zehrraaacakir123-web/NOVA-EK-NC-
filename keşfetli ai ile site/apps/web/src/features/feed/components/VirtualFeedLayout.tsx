"use client";

import { useEffect, useRef } from "react";
// Production'da: import { Virtuoso } from "react-virtuoso" (List Virtualization için eklenti)
import { Card, CardContent } from "@/shared/ui/card";

/**
 * PRODUCTION FEED (Virtualization + Telemetry Dwell Tracking)
 * Bu bileşen ekranda aynı anda sadce 3 kart tutarak cihazı rahat(kasmadan) tutar.
 */
export function VirtualFeedLayout({ initialItems }: { initialItems: any[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  // IntersectionObserver ile "DWELL_TIME" (Okuma Süresi) tespiti ve AI tetikleyici
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const contentId = entry.target.getAttribute('data-content-id');
          // 3 saniyeden fazla kalırsa backend'e 'DWELL' at, Intervention Decider'ı tetikle
          // Bu bir mock logic, gerçekte setTimeout + debounce tracker kullanılır
          console.log(`[Observer] Item ${contentId} aktif görüş alanında.`);
        }
      });
    }, { threshold: 0.8 }); // Kartın %80'i görünürse

    const elements = document.querySelectorAll('.feed-item-observe');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [initialItems]);

  return (
    <div ref={containerRef} className="flex flex-col gap-6 w-full max-w-xl mx-auto py-8">
      {/* 
        MOCK VIRTUALIZATION: Gerçekte <Virtuoso totalCount={500} itemContent={(i) => <Item />} /> 
        kullanarak ağır kasmaları sıfıra indiririz.
      */}
      {initialItems.map((item, i) => (
        <Card key={item.id} data-content-id={item.id} className="feed-item-observe cursor-pointer transform hover:scale-[1.01]">
           {/* Trust Score < 70 ve User ise flu/soluk gösterilebilir (Bypass fake data) */}
          <CardContent className="p-6">
            <header className="flex justify-between items-center mb-4">
              <span className="text-xs uppercase font-bold text-zinc-500 tracking-wider flex items-center gap-2">
                {item.type} {item.provenance === 'AI_SYSTEM' && '✨'}
              </span>
              {/* Fake Data / Spam Detection Label */}
              {item.isSuspicious && (
                <span className="bg-red-100 text-red-700 text-[10px] px-2 py-0.5 rounded-full font-bold">
                  UNTRUSTED METRICS
                </span>
              )}
            </header>
            
            <article className="prose dark:prose-invert prose-zinc max-w-none text-sm md:text-base">
              {item.payload?.text || "Görsel / Otonom İçerik"}
            </article>

            {/* AI Intervention Enjeksiyonu Noktası (Kişiye Özel Ek: Quiz/Hint) */}
            {item.type === 'QUIZ' && (
              <div className="mt-6 border-t border-zinc-100 dark:border-zinc-800 pt-4 flex gap-2">
                <button className="flex-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 py-3 rounded-xl text-sm font-medium hover:bg-zinc-200">
                  {item.payload.options?.[0] || 'Seçenek A'}
                </button>
                <button className="flex-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 py-3 rounded-xl text-sm font-medium hover:bg-zinc-200">
                  {item.payload.options?.[1] || 'Seçenek B'}
                </button>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
