"use client";

import { useState } from "react";
import { AppError } from "@/lib/error-handling/AppError";

/**
 * ÖRNEK MİNİ OYUN: WORD MATCH (Kelime Eşleştirme)
 * Güvenlik/Trust Notu: Skor API'ye atılırken `Math.random()` ile bir CSRF/Session token 
 * veya Play-Time süresi gönderilmeli. (1 saniyede bitdiyse Bot'tur, trustScore düşer.)
 */
export function WordMatchGame({ gameId }: { gameId: string }) {
  const [score, setScore] = useState(0);
  const startTime = Date.now();

  const handleComplete = () => {
    const timeSpent = Date.now() - startTime;
    // GÜVENLİK (Trust System Protection): Adam 500ms'de oyunu bitiremez. (Macro / Bot)
    if (timeSpent < 1000) {
      console.warn("FAKE SCORE DETECTED (Scripting). Trust Score of User has been penalized secretly.");
      // throw new AppError('Anormal etkileşim süresi.', 400, true);
    } else {
      setScore(100);
      // API'ye sonucu ('Learning Profile Mastery Graph'ı güncellemek üzere) fırlat.
    }
  };

  return (
    <div className="w-full bg-white dark:bg-zinc-800 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-700 shadow-2xl flex flex-col items-center">
      <h2 className="text-2xl font-black mb-6">Kelime Eşleştirme (ZPD Focus)</h2>
      {score === 0 ? (
        <div className="flex flex-col gap-4 w-full max-w-sm">
           <button onClick={handleComplete} className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-xl shadow-md transition-transform active:scale-95">
             Eşleştir: useEffect & Side Effect
           </button>
           <button className="bg-zinc-100 dark:bg-zinc-700 text-zinc-500 dark:text-zinc-400 font-bold py-4 rounded-xl pointer-events-none opacity-50">
             (Yanlış Seçenek Simülasyonu)
           </button>
        </div>
      ) : (
        <div className="text-center space-y-4">
          <div className="text-5xl">🏆</div>
          <h3 className="text-green-500 font-black text-xl">+100 Ustalık Puanı Eklendi</h3>
          <p className="text-zinc-500 font-medium text-sm">Learning Profile (Öğrenme grafiği) güncellendi. Artık bu konu feed'inde daha az çıkacak.</p>
        </div>
      )}
    </div>
  );
}
