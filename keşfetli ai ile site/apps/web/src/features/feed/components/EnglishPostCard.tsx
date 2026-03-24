import { Card, CardContent, CardHeader } from "@/shared/ui/card";
import { useState } from "react";

// MOCK: Gerçekte Zod Tipinden (Content) beslenir
interface EnglishPostProps {
  topic: string; // Örn: Grammar / Present Perfect
  englishText: string;
  turkishTranslation: string;
  difficulty: string; // A1, A2, B1 vs
}

/**
 * ENGLISH-FIRST FEED KARTI
 * Türk kullanıcıya odaklı ama tamamen "İngilizce Düşünmeye" zorlayan UI dizaynı.
 * Açıklamalar (Türkçe kısımlar) varsayılan olarak BLUR (Bulanık) veya "Çeviriyi Gör" butonundadır.
 * Bu, kullanıcının doğrudan tembellik edip Türkçe okumasını engeller (English-First kuralı).
 */
export function EnglishPostCard({ topic, englishText, turkishTranslation, difficulty }: EnglishPostProps) {
  const [showTurkish, setShowTurkish] = useState(false);

  return (
    <Card className="hover:shadow-lg transition-transform hover:-translate-y-1">
      <CardHeader className="flex flex-row justify-between items-center pb-2 border-b border-zinc-100 dark:border-zinc-800">
        <span className="text-xs font-bold text-zinc-400 tracking-wider flex items-center gap-1">
          📖 {topic}
        </span>
        <span className="bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 text-xs px-2 py-1 rounded font-bold uppercase">
          Lvl: {difficulty}
        </span>
      </CardHeader>
      
      <CardContent className="pt-6 space-y-6">
        {/* ENGLISH FIRST KURALI */}
        <h2 className="text-xl md:text-2xl font-serif text-zinc-900 dark:text-zinc-50 leading-relaxed tracking-wide">
          "{englishText}"
        </h2>
        
        {/* Çeviri/Destek İhtiyacı Karşılanıyor */}
        <div className="pt-2">
          {!showTurkish ? (
             <button 
               onClick={() => setShowTurkish(true)}
               className="text-sm font-semibold text-blue-500 hover:text-blue-600 dark:hover:text-blue-400 bg-blue-50 dark:bg-blue-900/10 px-3 py-1.5 rounded-lg transition"
             >
                Türkçesini Göster
             </button>
          ) : (
             <div className="bg-zinc-50 dark:bg-zinc-800/50 p-4 rounded-xl text-sm md:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed border border-zinc-100 dark:border-zinc-800 animate-slide-up">
                {turkishTranslation}
                <div className="mt-4 pt-3 border-t border-zinc-200 dark:border-zinc-700 flex justify-between">
                   <button className="text-xs text-zinc-500 hover:text-zinc-900">↑ AI Açıklaması İste</button>
                   <button className="text-xs text-zinc-500 hover:text-zinc-900" onClick={() => setShowTurkish(false)}>Kapat</button>
                </div>
             </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
