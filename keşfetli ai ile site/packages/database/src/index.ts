/**
 * GLOBAL PRISMA CLIENT (NEXT.JS CONNECTION EXHAUSTION KALKANI)
 *  
 * HATA: Next.js Fast Refresh (Hot-Reload) her dosya kaydında yeni bir 
 * Node process yaratır. Eğer PrismaClient'ı normal çağırırsak her denemede 
 * yeni bir veritabanı bağlantısı açar ve "FATAL: too many connections" hatasıyla
 * PostgreSQL veya Supabase sunucusunu ÇÖKERTİR!
 * 
 * ÇÖZÜM: Global (Singleton) pattern kullanarak bağlantıyı tek bir elde tuttuk.
 */

import { PrismaClient } from '@prisma/client';

const prismaClientSingleton = () => {
  return new PrismaClient({
    // İleride AWS veya Vercel'de yavaşlarsa Query Loglarını inceleyebilmek için:
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });
};

type PrismaClientSingleton = ReturnType<typeof prismaClientSingleton>;

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClientSingleton | undefined;
};

export const db = globalForPrisma.prisma ?? prismaClientSingleton();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db;

// Paket dışarıya PrismaClient'i ve db (singleton) objesini aynı anda açar.
// İstenilen her uygulamadan import { db } from "database" yapılabilir.
export * from '@prisma/client';
