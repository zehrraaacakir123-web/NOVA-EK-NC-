"use client";

import { useState } from "react";
import { Card } from "@/shared/ui/card";
import { cn } from "@/shared/lib/utils";

// Örnek Soru Havuzu (Gerçekte Backend'den IRT - Item Response Theory mantığıyla dinamik gelir)
const DIAGNOSTIC_QUESTIONS = [
  { id: "q1", level: "A1", type: "VOCAB", text: "Elma kelimesinin İngilizcesi nedir?", options: ["Apple", "Orange", "Banana", "Grapes"] },
  { id: "q2", level: "A2", type: "GRAMMAR", text: "She ___ to the store yesterday.", options: ["goes", "go", "went", "going"] },
  { id: "q3", level: "B1", type: "READING", text: "What is the synonym of 'Ambiguous'?", options: ["Clear", "Vague", "Bright", "Loud"] }
];

export function DiagnosticOnboardingTest() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | null>>({});
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = DIAGNOSTIC_QUESTIONS[currentIndex];

  const handleAnswer = (answer: string | null) => {
    setAnswers(prev => ({ ...prev, [currentQ.id]: answer }));
    
    // YENİ KURAL: AI Her sorudan sinyal toplar (Zaman, Eminlik, vs). 
    // State Backend'e anlık sync edilebilir.

    if (currentIndex < DIAGNOSTIC_QUESTIONS.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
      // Backend'e sonucu yolla -> Profil (EnglishLearningProfile) oluştur
    }
  };

  if (isFinished) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center space-y-6 fade-in">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl">✓</div>
        <div>
          <h2 className="text-2xl font-black mb-2">Harika! Seni biraz tanıdım.</h2>
          <p className="text-zinc-500 font-medium">Büyük olasılıkla <b>A2/B1</b> seviyesindesin. Sana özel İngilizce akışını (Feed) hazırlıyorum...</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg active:scale-95">
          Akışa Git
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg mx-auto py-8">
      <div className="mb-8 space-y-2">
        <h1 className="text-2xl font-black">Tanışma Turu 🎯</h1>
        <p className="text-sm text-zinc-500 font-medium">Bu bir sınav değil. Senin için en iyi içerikleri sunabilmem için bir kaç soru.</p>
      </div>

      <div className="flex w-full h-1 bg-zinc-100 rounded-full mb-8 overflow-hidden">
        <div 
          className="h-full bg-blue-500 transition-all duration-500"
          style={{ width: `${(currentIndex / DIAGNOSTIC_QUESTIONS.length) * 100}%` }}
        ></div>
      </div>

      <Card className="p-6 md:p-8 animate-slide-up">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-500 mb-4 block">
          {currentQ.type} • Soru {currentIndex + 1}
        </span>
        <h2 className="text-xl md:text-2xl font-semibold mb-8 text-zinc-800 dark:text-zinc-100">
          {currentQ.text}
        </h2>

        <div className="space-y-3">
          {currentQ.options.map(opt => (
            <button 
              key={opt}
              onClick={() => handleAnswer(opt)}
              className="w-full text-left p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 font-medium transition-all"
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="mt-8 pt-4 border-t border-zinc-100 dark:border-zinc-800 text-center">
          <button 
            onClick={() => handleAnswer(null)}
            className="text-sm font-semibold text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
          >
            Bilmiyorum (Atla)
          </button>
        </div>
      </Card>
    </div>
  );
}
