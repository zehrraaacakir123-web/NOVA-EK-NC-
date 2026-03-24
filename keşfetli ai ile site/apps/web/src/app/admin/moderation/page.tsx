import { Card } from "@/shared/ui/card";

/**
 * ADMIN: MODERATION QUEUE EKRANI
 * Burası "Trust/Safety" merkezidir. AI'ın (Generator Agent) kendi güvenini (Confidence)
 * %90'ın altında tuttuğu (Riskli) veya Spam/Bot detection'a takılan her şey "PENDING"
 * olarak bu Tinder style Review ekranına düşer. Kesinlikle eğitime/feede girmemiştir.
 */
export default async function ModerationQueuePage() {
  
  // Fake DB GET Request -> WHERE VerifyStatus = 'PENDING' OR isSuspicious = true
  const pendingItems = [
    { id: '1', type: 'QUIZ', topic: 'React', author: 'AI_SYSTEM', confidence: 64, flagReason: 'Low AI Confidence (Hallucination Risk)' },
    { id: '2', type: 'POST', topic: 'General', author: 'USER', trustScore: 12, flagReason: 'Bot/Spam Behaviour (1s = 50 likes)' }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      <header className="flex justify-between items-end border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-red-600 dark:text-red-500">Moderation & Safety Queue</h1>
          <p className="text-zinc-500 font-medium text-sm mt-1">Eğitim Verisine (Learning Graph) ve Ana Akışa geçiş kapısı.</p>
        </div>
        <div className="bg-zinc-100 dark:bg-zinc-800 px-4 py-2 rounded-lg font-mono text-sm">
          Kuyruk: <b>{pendingItems.length}</b> Riskli Öğe
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {pendingItems.map((item) => (
          <Card key={item.id} className="p-6 relative overflow-hidden border-orange-200 dark:border-orange-900">
             <div className="absolute top-0 right-0 w-2 h-full bg-orange-500"></div>
             
             <div className="flex justify-between items-start mb-4">
                <span className="bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300 px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider">
                  ⚠️ {item.flagReason}
                </span>
             </div>

             <div className="space-y-2 mb-6 text-sm text-zinc-700 dark:text-zinc-300">
               <p><b>Provenance (Kaynak):</b> {item.author}</p>
               <p><b>Type:</b> {item.type}</p>
               {item.author === 'AI_SYSTEM' && <p><b>Confidence:</b> %{item.confidence}</p>}
               {item.author === 'USER' && <p><b>Trust Score:</b> {item.trustScore}/100</p>}
             </div>

             <div className="flex gap-3">
                <button className="flex-1 bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400 border border-red-200 dark:border-red-900 rounded-lg py-2 text-sm font-semibold hover:bg-red-100 transition">
                  Reject & Delete
                </button>
                <button className="flex-1 bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-400 border border-green-200 dark:border-green-900 rounded-lg py-2 text-sm font-semibold hover:bg-green-100 transition">
                  Approve (Verify)
                </button>
             </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
