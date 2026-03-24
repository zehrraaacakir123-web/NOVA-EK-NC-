import { useLearningStore } from '../store/useLearningStore';

export default function FeedItem({ data, index }: { data: any, index: number }) {
  const triggerIntervention = useLearningStore((state) => state.triggerIntervention);
  const registerWeakness = useLearningStore((state) => state.registerWeakness);

  const simulateDwellTime = () => {
    // Mock user struggling
    console.log(`[Observer AI] User paused on topic: ${data.topic}`);
    registerWeakness(data.topic);
    setTimeout(() => {
      triggerIntervention('quiz');
    }, 1500);
  };

  return (
    <article 
      className="w-full bg-white dark:bg-zinc-800 rounded-3xl p-5 mb-4 shadow-sm border border-gray-100 dark:border-zinc-700 slide-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-400 to-indigo-500"></div>
        <div>
          <h3 className="font-semibold text-sm">{data.author}</h3>
          <p className="text-xs text-zinc-500">2 saat önce • {data.topic}</p>
        </div>
      </div>
      
      <p className="text-base leading-relaxed text-zinc-800 dark:text-zinc-200 mb-4">
        {data.content}
      </p>

      {/* Simulated interaction to trigger Learning Motor */}
      <div className="flex gap-4 border-t border-gray-100 dark:border-zinc-700 pt-3">
        <button 
          className="text-sm font-medium text-zinc-500 hover:text-blue-500 transition"
          onClick={simulateDwellTime}
        >
          [Simüle Et: Uzun Süre İncele]
        </button>
      </div>
    </article>
  );
}
