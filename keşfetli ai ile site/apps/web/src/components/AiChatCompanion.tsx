"use client";

import { useLearningStore } from '../store/useLearningStore';

export default function AiChatCompanion() {
  const { showChat, toggleChat } = useLearningStore();

  if (!showChat) return null;

  return (
    <div className="fixed bottom-0 right-0 md:right-auto md:left-1/2 md:-translate-x-1/2 w-full max-w-md h-[60vh] bg-white dark:bg-zinc-900 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] dark:shadow-[0_-10px_40px_rgba(0,0,0,0.5)] z-40 border border-t border-zinc-200 dark:border-zinc-800 flex flex-col slide-up">
      <div className="flex justify-between items-center p-4 border-b border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <h3 className="font-semibold text-sm">Öğrenme Asistanı</h3>
        </div>
        <button onClick={toggleChat} className="text-zinc-500 hover:text-zinc-800 p-2">Kapat</button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
        <div className="bg-zinc-100 dark:bg-zinc-800 self-start px-4 py-3 rounded-2xl rounded-tl-sm text-sm text-zinc-800 dark:text-zinc-200 max-w-[85%]">
          Merhaba! Son incelediğin Python Pattern Matching kartında bir konuyu merak ettin sanırım. Nasıl yardımcı olabilirim? 
        </div>
      </div>

      <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 rounded-t-3xl">
        <div className="flex gap-2">
          <input 
            type="text" 
            placeholder="Anlamadığın konuyu sor..." 
            className="flex-1 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-full px-4 text-sm outline-none focus:border-blue-500 transition shadow-sm"
          />
          <button className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold shadow-md hover:bg-blue-600 transition">
            →
          </button>
        </div>
      </div>
    </div>
  );
}
