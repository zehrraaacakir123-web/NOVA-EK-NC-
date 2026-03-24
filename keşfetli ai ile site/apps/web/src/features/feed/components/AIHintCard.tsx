"use client";

import { Info } from "lucide-react";

export interface AIHintCardProps {
  id: string;
  topic: string;
  message: string;
  ruleData?: string;
}

export function AIHintCard({ topic, message, ruleData }: AIHintCardProps) {
  return (
    <div className="w-full max-w-lg mx-auto my-4 p-5 rounded-3xl bg-amber-50 dark:bg-amber-900/10 border-l-4 border-amber-400 shadow-sm flex gap-4 items-start group transition-all hover:bg-amber-100/50 dark:hover:bg-amber-900/20 overflow-hidden">
      <div className="shrink-0 mt-1">
        <div className="w-8 h-8 rounded-full bg-amber-200/50 dark:bg-amber-500/20 flex items-center justify-center">
          <Info className="w-4 h-4 text-amber-700 dark:text-amber-400" />
        </div>
      </div>
      
      <div className="flex-1 min-w-0 flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-500 whitespace-nowrap">
            Rukiye Ekinci İpucu
          </h4>
          <span className="text-[10px] bg-amber-200/50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-400 px-2 py-0.5 rounded-full truncate max-w-full">
            {topic}
          </span>
        </div>
        
        {/* break-words ve hyphens-auto sayesinde 320px mobil ekranda bile yana taşma yapmaz */}
        <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium break-words hyphens-auto">
          {message}
        </p>
        
        {ruleData && (
          <div className="mt-1 pt-3 border-t border-amber-200/50 dark:border-amber-900/50 overflow-x-auto custom-scrollbar pb-1">
            {/* Kod satırlarının (Rule Data) taşmasını engellemek için overflow-x kullanıldı */}
            <code className="text-xs text-amber-900 dark:text-amber-300 font-mono bg-amber-100 dark:bg-amber-900/30 px-2 py-1.5 rounded-md whitespace-pre-wrap break-all block">
              {ruleData}
            </code>
          </div>
        )}
      </div>
    </div>
  );
}
