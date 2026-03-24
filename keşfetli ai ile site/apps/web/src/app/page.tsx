import { getFeed } from '@/features/feed/api/getFeed';
import { FeedItemCard } from '@/features/feed/components/FeedItemCard';

/**
 * PRODUCTION AÇIKLAMASI (RSC):
 * Bu bileşen Next.js'in Server Component modelini kullanır (SSR).
 * Client Bundle'a JavaScript kodu taşımaz. API çağrısı ve Zod doğrulaması Sunucuda gerçekleşir.
 * Eğer Zod patlarsa Server 500 döner (Hata Boundary'ye fırlatılır).
 * İstemci tarafında "bozuk UI" ya da "hackli JSON" asla render edilmez.
 */

// Sayfa route tip tanımları i18n düşünülerek yapılmıştır (Örn: params.lang)
export default async function FeedPage() {
  const initialFeed = await getFeed('tr');

  return (
    <div className="w-full h-full p-4 fade-in overflow-y-scroll scroll-smooth max-w-xl mx-auto py-8">
      <header className="mb-6 border-b border-zinc-100 dark:border-zinc-800 pb-4">
        <h1 className="text-2xl font-black mb-1">Kesişyol Öğrenme Akışı</h1>
        <p className="text-sm text-zinc-500">
          SSR Rendered • Strict Validation Aktif
        </p>
      </header>
      
      <main className="flex flex-col gap-6">
        {initialFeed.map((item) => (
          <FeedItemCard key={item.id} item={item} />
        ))}
      </main>

      <footer className="mt-12 text-center text-xs text-zinc-400">
        Infinite Scroll Observer buraya gelecek.
      </footer>
    </div>
  );
}
