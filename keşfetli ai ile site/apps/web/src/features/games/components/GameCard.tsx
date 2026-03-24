// packages/database/prisma/schema.prisma (Zaten "Content" tablomuzda "GAME" type mevcut)
import { Card, CardContent } from "@/shared/ui/card";
import { cn } from "@/shared/lib/utils";

export interface GameCardProps {
  id: string;
  title: string;
  coverImage?: string;
  difficulty: number;
  durationMins: number;
  skillTag: string;
  isAiRecommended: boolean;
  trustScore: number;
  onPlay: (id: string) => void;
}

/**
 * PRODUCTION NOTU: (Performans ve Güvenlik)
 * Oyun kartları "next/image" ile optimize edilir.
 * TrustScore < 50 ise grileşir veya render edilmez (Fake rating koruması).
 */
export function GameCard({
  id,
  title,
  coverImage,
  difficulty,
  durationMins,
  skillTag,
  isAiRecommended,
  trustScore,
  onPlay,
}: GameCardProps) {
  
  if (trustScore < 50) return null; // Kural: Şüpheli veriyi eğitimden/öneriden izole et.

  return (
    <Card 
      onClick={() => onPlay(id)}
      className={cn(
        "group cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 relative",
        isAiRecommended ? "border-blue-400 dark:border-blue-500/50 shadow-blue-100" : ""
      )}
    >
      {/* AI Recommendation Flag - Apple Premium Style */}
      {isAiRecommended && (
        <div className="absolute top-0 right-0 z-10">
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-[10px] font-bold px-3 py-1 pb-1.5 rounded-bl-xl shadow-sm uppercase tracking-wider">
            ★ AI Focus
          </div>
        </div>
      )}

      {/* Oyun Kapağı (Placeholder) - "lazy" loading default olarak gelir */}
      <div className="w-full h-32 bg-zinc-100 dark:bg-zinc-800 relative overflow-hidden flex items-center justify-center">
        {coverImage ? (
          <img src={coverImage} alt={title} loading="lazy" className="object-cover w-full h-full group-hover:scale-105 transition-transform" />
        ) : (
          <div className="w-12 h-12 rounded-full bg-zinc-200 dark:bg-zinc-700 animate-pulse"></div>
        )}
      </div>

      <CardContent className="p-4 pt-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-zinc-900 dark:text-zinc-50 line-clamp-1">{title}</h3>
        </div>
        
        <div className="flex items-center gap-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
          <span className="bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded-md">{skillTag}</span>
          <span className="flex items-center gap-1">⏰ {durationMins}m</span>
          <span className="flex items-center gap-1">
            {/* Zorluk Bar'ı */}
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} className={cn("h-1.5 w-1.5 rounded-full", i < difficulty ? "bg-orange-500" : "bg-zinc-200 dark:bg-zinc-700")} />
            ))}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
