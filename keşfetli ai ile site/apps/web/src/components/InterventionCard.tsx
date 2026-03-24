import { useLearningStore } from '../store/useLearningStore';
import { useState } from 'react';

export default function InterventionCard() {
  const { activeIntervention, closeIntervention, addScore, weakTopics } = useLearningStore();
  const [answered, setAnswered] = useState(false);

  const topic = weakTopics[weakTopics.length - 1] || 'Genel';

  const handleAnswer = (correct: boolean) => {
    setAnswered(true);
    if (correct) addScore(10);
    setTimeout(() => {
      closeIntervention();
    }, 1500);
  };

  return (
    <div className="w-[90%] bg-white dark:bg-zinc-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden transition-all duration-300">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 to-orange-400"></div>
      <button 
        onClick={closeIntervention} 
        className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
      >
        ✕
      </button>

      <h2 className="text-sm font-bold text-orange-500 mb-1 uppercase tracking-wider">AI Müdahalesi</h2>
      <h3 className="text-lg font-semibold mb-4 text-zinc-800 dark:text-zinc-100">
        Bu konuda ({topic}) zorlandığını fark ettim. Ufak bir pratik yapalım mı?
      </h3>

      {!answered ? (
        <div className="space-y-3 mt-4">
          <p className="text-sm mb-4">React component yaşam döngüsünde component ilk mount edildiğinde çalışan method nedir?</p>
          <button 
            onClick={() => handleAnswer(false)}
            className="w-full text-left px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition"
          >
            A) componentDidUpdate
          </button>
          <button 
            onClick={() => handleAnswer(true)}
            className="w-full text-left px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition"
          >
            B) componentDidMount
          </button>
        </div>
      ) : (
        <div className="mt-6 py-4 text-center text-green-500 font-bold bg-green-50 dark:bg-green-900/20 rounded-xl">
          Harika! Öğrenme profiline +10 puan eklendi. Ana akışa dönülüyor...
        </div>
      )}
    </div>
  );
}
