/**
 * i18n Konfigürasyonu
 * Sistem ileride 10+ dili destekleyeceği için "next-intl" mantığı ile rotaları böler.
 * Desteklenmeyen bir dile girilirse otomatik `fallbackLocale` düşer.
 */

export const i18nConfig = {
  defaultLocale: 'tr',
  locales: ['tr', 'en', 'es', 'de', 'fr', 'pt', 'ru', 'zh', 'ja', 'ar'], // 10 dil altyapısı hazır
  localeDetection: true, // Tarayıcı dilini anla
};

export type Locale = (typeof i18nConfig)['locales'][number];

/**
 * PRODUCTION NOTU (HATA ÖNLEME):
 * Gelen dize (string) gerçekten desteklenen bir dil mi? Değilse default at.
 * Kullanıcının veya AI'ın URL'i manipüle etmesini önler.
 */
export function validateLocale(locale: string): Locale {
  if (i18nConfig.locales.includes(locale as Locale)) {
    return locale as Locale;
  }
  return i18nConfig.defaultLocale;
}
