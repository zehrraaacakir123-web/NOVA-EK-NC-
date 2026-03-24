import type { Metadata } from 'next';
import { validateLocale } from '@/core/i18n/config';

// 1. Global Meta/SEO Foundation
export const metadata: Metadata = {
  title: 'Adaptive Learning Space',
  description: 'Geleceğin Eğitim Ağında Size Özel Akış',
  robots: 'noindex, nofollow', // MVP sürümü için dışarıya kapalı
};

/**
 * İstemci Kök Rota Dizisi (/[locale] tabanlı).
 * "en, tr, ar" url üzerinden sisteme güvenli `locale` sokar.
 */
export default function LocaleRootLayout({
  children,
  params: { locale }
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  // 2. Mimaride bahsettiğimiz mecburi validasyon
  const strictLocale = validateLocale(locale);

  return (
    <html lang={strictLocale} dir={strictLocale === 'ar' ? 'rtl' : 'ltr'}>
      <body className="flex justify-center bg-gray-50 dark:bg-zinc-950 min-h-screen text-zinc-900 dark:text-zinc-100 antialiased selection:bg-blue-500/30">
        
        {/* Güvenli ErrorBoundary ve Provider'lar (Zustand/Session) bu katmanda sarılacak */}
        <main className="relative w-full max-w-md h-screen overflow-hidden bg-white dark:bg-zinc-900 shadow-2xl">
          {children}
        </main>
        
      </body>
    </html>
  );
}
