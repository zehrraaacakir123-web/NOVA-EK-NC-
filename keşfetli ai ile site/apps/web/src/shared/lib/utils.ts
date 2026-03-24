import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * UTILS: COMPONENT STYLING (THE VITAL CN FUNCTION)
 * Bu fonksiyon Tailwind-merge ve CLSX kombinasyonu ile Next.js
 * bileşenlerinde koşullu stil (Conditional Class) yönetimini kusursuz yapar.
 * Vercel'de tasarımın patlamasına engel olan ana sigortadır.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
