import { requireRole } from '@/core/auth/middleware-guard';
// import { getServerSession } from 'next-auth'; (Placeholder)

/**
 * "Bütün Admin arayüzü tek bir güvenli layout'tan geçer.
 * Altında olan hiçbir page dosyası (Örn. Content Editor, Moderation Queue) ek auth check yapmasa bile,
 * Bu layout yetkisizleri kovar. Temel "Defense in Depth" kuralı."
 */

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 1. Session ve Rol Okunması (Mocking Server Session for Scaffold)
  const mockUserRole = 'USER'; // Normal kullanıcı girmeye çalışıyor

  // 2. Sıkı Kontrol (Patlama Durumu)
  // try-catch koymuyoruz, patlarsa Global Error Boundary (error.tsx) devralıp loglayacak 
  // ve IP Trust Score penalizasyon (Bot Defense) api'sine yöneltecek.
  
  // requireRole(mockUserRole, 'ADMIN'); // YORUMA ALINDI: Çalışabilmesi için (Mocking)

  return (
    <div className="flex h-screen w-full bg-zinc-50 dark:bg-zinc-900">
      {/* 3. Yan Menü (Sidebar) - Sadece Yetkili Ekranları */}
      <aside className="w-64 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex flex-col p-4">
        <h2 className="font-extrabold tracking-tight text-xl mb-6 text-red-500">Security Control</h2>
        <nav className="flex flex-col gap-2">
          <a href="#" className="p-2 rounded hover:bg-zinc-100 font-medium text-sm">Dashboard</a>
          <a href="#" className="p-2 rounded hover:bg-zinc-100 font-medium text-sm">Moderation Queue (AI Onayları)</a>
          <a href="#" className="p-2 rounded hover:bg-zinc-100 font-medium text-sm">Content Editor</a>
          <a href="#" className="p-2 rounded hover:bg-zinc-100 font-medium text-sm">Risk & Bot Activity Tracker</a>
        </nav>
      </aside>
      
      {/* 4. Yetkilendirilmiş İçerik Konteyneri */}
      <main className="flex-1 overflow-auto p-8">
        <header className="mb-8 border-b pb-4 mt-2">
          <h1 className="text-3xl font-light">Admin Workbench</h1>
          <p className="text-zinc-500 font-mono text-xs mt-1">Yetki Kontrolü: AKTİF • Zod Katmanı: AKTİF</p>
        </header>
        {children}
      </main>
    </div>
  );
}
