import { AIQuizCard, AIQuizCardProps } from "./AIQuizCard";
import { AIHintCard, AIHintCardProps } from "./AIHintCard";
import { EnglishPostCard, EnglishPostProps } from "./EnglishPostCard";

export type FeedItemData = 
  | { type: 'POST'; data: EnglishPostProps }
  | { type: 'QUIZ'; data: AIQuizCardProps }
  | { type: 'HINT'; data: AIHintCardProps };

interface FeedItemRendererProps {
  item: FeedItemData;
  index: number;
}

/**
 * FEED ITEM RENDERER (Düzenleyici Fabrika)
 * Arka plandan kopup gelen "Her türlü içeriği" doğru karta yönlendirir.
 * Eğer Prisma/Swarm'dan 'QUIZ' geldiyse, Feed arasında test yaptırır.
 * Eğer 'POST' geldiyse İngilizce okuma metni (EnglishPostCard) basar.
 */
export function FeedItemRenderer({ item, index }: FeedItemRendererProps) {
  switch (item.type) {
    case 'POST':
      return <EnglishPostCard {...item.data} />;
      
    case 'QUIZ':
      return (
        <div className="my-8 relative">
           {/* Baştan aşağı inen bir bağlantı hissi yaratır */}
           <div className="absolute -top-8 left-1/2 w-0.5 h-8 bg-gradient-to-b from-transparent to-purple-500/20" />
           <AIQuizCard {...item.data} />
           <div className="absolute -bottom-8 left-1/2 w-0.5 h-8 bg-gradient-to-t from-transparent to-purple-500/20" />
        </div>
      );
      
    case 'HINT':
      return <AIHintCard {...item.data} />;
      
    default:
      return null;
  }
}
