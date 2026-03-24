import { AppError } from '@/lib/error-handling/AppError';
import type { UserRole } from '@/core/types/common';

/**
 * Server Component ve API'lerde Yetki/Rol (RBAC) Doğrulama.
 * Session kontrol edilir. Kullanıcı 'ADMIN' vb. yetkiye sahip değilse fırlatır.
 */
export function requireRole(currentUserRole: UserRole | undefined, requiredRole: UserRole) {
  if (!currentUserRole) {
    throw new AppError('Yetkisiz Erişim. Lütfen giriş yapın.', 401, false);
  }

  const roleHierarchy: Record<UserRole, number> = {
    USER: 1,
    MODERATOR: 2,
    ADMIN: 3
  };

  const currentLevel = roleHierarchy[currentUserRole];
  const reqLevel = roleHierarchy[requiredRole];

  if (currentLevel < reqLevel) {
    // Admin yetkisi gerektiren yere normal User girmeye çalıştı!
    // Güvenlik zafiyeti kokusu. Bot veya kötü niyetli olabilir.
    throw new AppError('Bu işlemi yapmaya yetkiniz bulunmuyor.', 403, true); 
  }
}
