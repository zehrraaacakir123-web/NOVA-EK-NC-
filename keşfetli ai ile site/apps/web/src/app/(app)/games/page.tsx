"use client";

import { useAppStore } from "@/shared/store/useAppStore";
import { GameCard } from "@/features/games/components/GameCard";
import dynamic from "next/dynamic";
import { useState } from "react";

// PERFORMANCE KURALI: Oyunları bundle'ın (ana dosyanın) içine koyma!
// Lazy Loading (Dynamic Import) ile kullanıcı TIKLADIĞINDA indir (Code Splitting).
const DynamicWordMatch = dynamic(() => import("@/features/games/components/WordMatchGame").then(m => m.WordMatchGame), {
  loading: () => <div className="h-64 w-full flex items-center justify-center bg-zinc-50 dark:bg-zinc-900 rounded-3xl animate-pulse">Yükleniyor...</div>,
  ssr: false // Oyunlar client-side çalışır
});

export default function GamesHubPage() {
  const [activeGame, setActiveGame] = useState<string | null>(null);

  // MOCK VERİ: Normalde React Query (useQuery) ile AI Profiler Agent'tan çekilir
  const recommendedGames = [
    { id: 'g1', title: 'React Hooks Eşleştirme', difficulty: 2, durationMins: 3, skillTag: 'Frontend', isAiRecommended: true, trustScore: 98 },
    { id: 'g2', title: 'Python Loop Tamamlama', difficulty: 1, durationMins: 2, skillTag: 'Python', isAiRecommended: true, trustScore: 95 }
  ];

  const quickGames = [
    { id: 'g3', title: 'SQL True / False', difficulty: 3, durationMins: 5, skillTag: 'Database', isAiRecommended: false, trustScore: 80 }
  ];

  const handlePlay = (id: string) => {
    setActiveGame(id);
    // Burada Telemetry (Observer Agent) bilgilendirilir -> "Kullanıcı oyuna RIZA gösterdi."
  };

  if (activeGame) {
    return (
      <div className="w-full max-w-2xl mx-auto p-4 flex flex-col items-center pt-8 fade-in">
        <button className="self-start text-zinc-500 hover:text-zinc-900 font-semibold mb-6 flex gap-2 items-center" onClick={() => setActiveGame(null)}>
          ← Hub'a Dön
        </button>
        <DynamicWordMatch gameId={activeGame} />
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-4 md:p-8 space-y-12">
      <header className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">Öğrenme Merkezi 🎮</h1>
        <p className="text-zinc-500 text-sm md:text-base font-medium">Sana özel zayıf noktalarını hedefleyen mini antrenmanlar.</p>
      </header>

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-blue-600 dark:text-blue-400 flex items-center gap-2">
          AI Hedefleri (Öncelikli)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {recommendedGames.map(g => (
            <GameCard key={g.id} {...g} onPlay={handlePlay} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-zinc-800 dark:text-zinc-200">
          Tüm Antrenmanlar
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {quickGames.map(g => (
            <GameCard key={g.id} {...g} onPlay={handlePlay} />
          ))}
        </div>
      </section>
    </div>
  );
}
