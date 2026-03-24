/**
 * Özel Uygulama Hatası (Custom Error Boundary için).
 * "System patladı" demek yerine neyin neden patladığını güvenle fırlatırız.
 * UI'a stack trace SIZMAMALIDIR (Güvenlik zafiyeti).
 */
export class AppError extends Error {
  public statusCode: number;
  public isOperational: boolean;
  public trustPenalty: boolean; // Kullanıcı kasti hata mı (spam) tetikledi?

  constructor(message: string, statusCode: number = 500, trustPenalty: boolean = false) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true; // Programcı hatası değil, bilinen (yakalanabilen) akış.
    this.trustPenalty = trustPenalty;

    Object.setPrototypeOf(this, AppError.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * KULLANIM ÖRNEĞİ (Güvenlik Katmanı):
 * Rate Limit aşıldıysa:
 * throw new AppError('Çok fazla istek, lütfen bekleyin.', 429, true)
 * Yakalanan yerde `trustPenalty === true` ise kullanıcının sistem 'trustScore'u -5 düşürülür.
 */
