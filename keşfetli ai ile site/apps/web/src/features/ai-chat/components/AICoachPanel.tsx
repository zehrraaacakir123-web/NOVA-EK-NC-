import { useAppStore } from "@/shared/store/useAppStore";
import { cn } from "@/shared/lib/utils";
import { useSwarmStream } from "../hooks/useSwarmStream";
import { FormEvent, useRef } from "react";

export function AICoachPanel() {
  const { isAiCoachOpen, toggleAiCoach } = useAppStore();
  const { isThinking, logs, finalOutput, generateSwarmResponse } = useSwarmStream();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isThinking) return; // Anti-Spam: GPU Patlaması (DDoS) Engellendi (OOM Shield)
    
    const val = inputRef.current?.value.trim();
    if (val) {
      generateSwarmResponse(val);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <>
      {isAiCoachOpen && (
        <div 
          className="fixed inset-0 z-40 bg-zinc-950/20 backdrop-blur-sm md:hidden transition-opacity" 
          onClick={toggleAiCoach}
        />
      )}

      <aside
        className={cn(
          "fixed z-50 flex flex-col bg-white dark:bg-zinc-950 border-l border-zinc-200 dark:border-zinc-800 shadow-2xl transition-transform duration-300 ease-in-out",
          "bottom-0 left-0 right-0 h-[75vh] w-full rounded-t-3xl translate-y-full data-[state=open]:translate-y-0",
          "md:top-0 md:bottom-auto md:right-0 md:h-screen md:max-w-md md:rounded-l-3xl md:rounded-tr-none md:translate-y-0 md:translate-x-full md:data-[state=open]:translate-x-0"
        )}
        data-state={isAiCoachOpen ? "open" : "closed"}
      >
        <header className="p-4 md:p-5 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center bg-zinc-50/50 dark:bg-zinc-900/50 rounded-t-3xl md:rounded-tl-3xl shrink-0">
          <div className="flex items-center gap-3">
             <span className="relative flex h-3 w-3 shrink-0">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
             </span>
             <h2 className="font-semibold text-base md:text-lg tracking-tight truncate">AI Yardımcı (Context Aware)</h2>
          </div>
          <button 
            onClick={toggleAiCoach}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition shrink-0"
            aria-label="Panel'i Kapat"
          >
            ✕
          </button>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-5 scroll-smooth flex flex-col gap-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-900 dark:text-blue-100 p-4 rounded-2xl rounded-tl-sm text-sm leading-relaxed max-w-[90%] md:max-w-[85%] shadow-sm transition-all break-words">
              Merhaba! Son incelediğin React konulu kartın zor olduğunu ("struggling" state) fark ettim. Dilersen sana adım adım, daha basit bir fonksiyon örneğiyle açıklayabilirim. İster misin?
            </div>

            {isThinking && (
              <div className="flex flex-col gap-1.5 text-[11px] md:text-xs font-mono text-zinc-400 dark:text-zinc-500 max-w-[90%] ml-4 border-l-2 border-zinc-200 dark:border-zinc-800 pl-3">
                {logs.map((logItem) => (
                  <span key={logItem.id} className="animate-pulse whitespace-pre-wrap break-words">
                    {logItem.text}
                  </span>
                ))}
              </div>
            )}

            {finalOutput && (
               <div className="bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 p-4 rounded-2xl rounded-tr-sm text-sm leading-relaxed max-w-[90%] md:max-w-[85%] self-end shadow-md transition-all break-words">
                 {finalOutput}
               </div>
            )}
        </main>

        <footer className="p-3 md:p-4 border-t border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-950 shrink-0">
           <form onSubmit={handleSubmit} className="flex gap-2 pb-safe">
             <div className="flex-1 bg-zinc-100 dark:bg-zinc-900 overflow-hidden rounded-full px-4 py-3 border border-zinc-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
                <input 
                  ref={inputRef}
                  type="text" 
                  disabled={isThinking}
                  placeholder={isThinking ? "Ajan Sürüsü Karar Veriyor..." : "Ajan Sürüsüne (Swarm) Sor..."} 
                  className="w-full bg-transparent outline-none text-sm placeholder:text-zinc-400 disabled:opacity-50"
                  aria-label="Ajan sürüsü sorusu"
                />
             </div>
             <button 
               type="submit"
               disabled={isThinking}
               className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 w-12 h-12 rounded-full flex items-center justify-center font-bold hover:scale-105 active:scale-95 transition-transform shadow-md disabled:bg-zinc-300 disabled:dark:bg-zinc-700 disabled:cursor-not-allowed shrink-0"
             >
                ↑
             </button>
           </form>
        </footer>
      </aside>
    </>
  );
}
