"use client";

import { useState } from "react";
import { cn } from "@/shared/lib/utils";
import { CheckCircle2, XCircle, Sparkles } from "lucide-react";

export interface AIQuizCardProps {
  id: string;
  topic: string;
  prompt: string;
  explanation?: string;
  options: { id: string; label: string; isCorrect: boolean }[];
  onComplete?: (score: number) => void;
}

export function AIQuizCard({ prompt, topic, options, explanation, onComplete }: AIQuizCardProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  const handleSelect = (optionId: string, isCorrect: boolean) => {
    if (isRevealed) return;
    setSelectedId(optionId);
    setIsRevealed(true);
    
    if (onComplete) {
      setTimeout(() => onComplete(isCorrect ? 100 : 0), 1000);
    }
  };

  return (
    <article className="w-full max-w-lg mx-auto bg-white dark:bg-zinc-950 rounded-[32px] overflow-hidden border border-purple-100/50 dark:border-purple-900/20 shadow-xl shadow-purple-500/5 transition-all duration-300 transform md:hover:-translate-y-1">
      <div className="px-5 py-4 flex items-center justify-between bg-gradient-to-r from-purple-50/50 to-transparent dark:from-purple-900/10 border-b border-purple-50/50 dark:border-purple-900/10 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Sparkles className="w-4 h-4 text-purple-500 animate-pulse shrink-0" />
          <span className="text-xs font-bold tracking-wider text-purple-700 dark:text-purple-400 uppercase truncate">
            AI Focus: {topic}
          </span>
        </div>
        <span className="text-[10px] font-medium text-zinc-400 bg-zinc-100 dark:bg-zinc-900 px-2 py-1 rounded-full whitespace-nowrap shrink-0 ml-2">
          GELİŞİM FIRSATI
        </span>
      </div>

      <div className="p-5 md:p-8 flex flex-col gap-6">
        {/* Yazı taşmasını engelleyen (Line-Clamp ve Break-Words) UI Güvenliği */}
        <h3 className="text-xl md:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 leading-snug break-words hyphens-auto">
          {prompt}
        </h3>

        <div className="flex flex-col gap-3">
          {options.map((opt) => {
            const isSelected = selectedId === opt.id;
            const showCorrect = isRevealed && opt.isCorrect;
            const showWrong = isRevealed && isSelected && !opt.isCorrect;

            return (
              <button
                key={opt.id}
                onClick={() => handleSelect(opt.id, opt.isCorrect)}
                disabled={isRevealed}
                className={cn(
                  "w-full flex items-center justify-between p-4 rounded-2xl border-2 text-left font-medium transition-all duration-200 group min-w-0",
                  !isRevealed && "border-zinc-200 dark:border-zinc-800 hover:border-purple-400 dark:hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/20",
                  showCorrect && "border-green-500 bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-300",
                  showWrong && "border-rose-500 bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300 animate-shake",
                  isRevealed && !isSelected && !opt.isCorrect && "opacity-40 border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50"
                )}
              >
                {/* min-w-0 ve break-words sayesinde en uzun İngilizce şıklar gelse bile kart dışına taşmaz */}
                <span className="min-w-0 break-words pr-4">{opt.label}</span>
                
                {/* İkonlar sağa dayalı ve ezilmemesi için shrink-0 atandı */}
                <div className="shrink-0">
                  {showCorrect && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                  {showWrong && <XCircle className="w-5 h-5 text-rose-500" />}
                </div>
              </button>
            );
          })}
        </div>

        {isRevealed && explanation && (
          <div className="mt-2 p-5 bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 animate-in fade-in slide-in-from-bottom-2">
            <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-2 truncate">
              {selectedId === options.find(o => o.isCorrect)?.id ? "Harika İş Çıkardın! 🎯" : "Neden Yanlış Oldu? 💡"}
            </h4>
            {/* Açıklama alanı line-clamp ile 5 satırı aşmaması sağlanarak layout patlaması önlendi */}
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed break-words line-clamp-6">
              {explanation}
            </p>
          </div>
        )}
      </div>
    </article>
  );
}
