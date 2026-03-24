# 👑 RUKİYE EKİNCİ - AI SYSTEM MASTER MANUAL (KULLANIM VE YAYIN REHBERİ)

Bu doküman, sıradan bir uygulamanın değil; dünyanın en gelişmiş "Gizli Öğrenme Ağı" ve "Otonom İngilizce İşletim Sisteminin" başucu kaynağıdır.

---

## 🏗️ 1. MİMARİ VİZYON: SİSTEM NASIL ÇALIŞIYOR?
Bu platform, kullanıcıya "İngilizce Öğren" demez. Kullanıcı sisteme girer, tıpkı Instagram veya TikTok'ta olduğu gibi içerikleri kaydırmaya başlar (Feed). 
Arka planda (Yapay Zeka) şu 3 sensör sürekli tetiktedir:
1. **Dwell Tracker (Duraklama Süresi):** Bir kullanıcı İngilizce bir içerikte (örneğin Present Perfect Tense içeren bir hikayede) 8 saniyeden fazla duraklarsa, sistem onun o konuyu anlamadığını sezer.
2. **Diagnostic Onboarding:** Kullanıcı ilk girdiğinde test edilir. "Skip/Bilmiyorum" butonuna bastığı an, sistem o kelime/kuralları `TopicSignal: UNKNOWN` olarak veri bankasına (`schema.prisma`) işler.
3. **Trust Score (Güvenlik Kalkanı):** Her beğeni, tıklama ve veri 0-100 arası bir "Trust Score" ile kaydedilir. Botlar veya spam tıklayan kullanıcılar AI Karar motorundan izole edilir.

---

## 🧠 2. THE SUPERINTELLIGENCE (SWARM ENGINE)
Uygulamanın kalbi `packages/ai-engine/src/swarm/index.ts` içerisinde yatar. Dışarıya veri gitmez, API Key (OpenAI vb.) kullanılmaz. Sistem kendi yerel LLM sunucunuza (Örn: Llama 3 veya DeepSeek Coder) doğrudan bağlanarak çalışır.

**Döngü (Reflection Loop) Şöyle İşler:**
- **Router Agent:** Sorunu nanosaniyeler içinde anlar ve görev dağılımı yapar (`llama3.1:8b` gibi küçük bir modelle ışık hızında çalışır).
- **Coder/Generator Agent:** İçeriği, Quizi veya kodu üretir.
- **Cruel QA Reviewer Agent:** *İşte sistemi Claude'dan güçlü yapan şey!* Üretilen Quizi veya kodu acımasızca denetler. Eğer yanlış gramer öğretiyorsa "REJECT" atar ve Coder'a "Bunu tekrar yaz" diyerek sistemi gerçeğe ulaşana kadar kendi içinde savaştırır.

Kullanıcı arayüzünde (`AICoachPanel.tsx`) ise bu düşünme savaşları, WebSocket (SSE Streaming) üzerinden şık bir "*Ajan Sürüsü Düşünüyor...*" animasyonuyla gösterilir.

---

## 🎨 3. UI / UX DİNAMİKLERİ (Tasarım Kalbi)
Uygulama tam bir **Apple** hissiyatına sahiptir. Yuvarlak hatlar, mor/lila gradient geçişler ve minimalizm hakimdir.
- **VirtualFeedLayout**: Sonsuz kaydırma midede şişkinlik (DOM yavaşlığı) yapmasın diye sadece ekranda görünen kartları işler.
- **EnglishPostCard**: Kartlar (Haber, Makale) hep İngilizcedir. Türkçesi default olarak "Blur"ludur. Göz tembelliği engellenir.
- **AIQuizCard & AIHintCard ("Dinamik Şırınga"):** Kullanıcının zorlandığı tespit edildiğinde, akışta bir sonraki kart olarak sızarlar. Doğru yaparsa konfeti patlar, yanlış yaparsa kart titrer (Shake) ve konu açıklanır.

---

## 🚀 4. YAYINA ALMA (PRODUCTION) VE ÇALIŞTIRMA

**Adım 1: Donanım ve Model Hazırlığı (Self-Hosted AI)**
Uygulama dışarıya bağımlı olmadığı için, sunucunuzda (veya lokal bilgisayarınızda) **Ollama** veya **vLLM** kurulu olmalıdır.
1. Ollama'yı kurduktan sonra terminalden: `ollama run qwen2.5-coder` (veya `llama3.1`) komutuyla yerel modelinizi ayağa kaldırın.
2. Model arka planda `http://127.0.0.1:11434` adresini dinlemeye başlar. Bizim AI Motorumuz tüm zekasını işte bu endpoint'ten çekecektir.

**Adım 2: Çevre Değişkenleri (Environment Variables)**
`.env` dosyanızı oluşturun ve Veritabanı (PostgreSQL) bağlantınızı girin:
`DATABASE_URL="postgresql://user:password@localhost:5432/rukiye_ekinci?schema=public"`

**Adım 3: Sistemi Başlatma (Magic Button)**
Hazırladığım `start.bat` isimli başlatıcı dosyaya çift tıklayın. Kod şu 3 adımı otomatik yapar:
1. `npm install` (Gerekli tüm kütüphaneleri kurar).
2. `npx prisma generate` (Devasa mimarideki veritabanı şemasını TypeScript ile eşitler).
3. `npm run dev --workspace=web` (Sunucuları ayağa kaldırır).
Pencere açılır açılmaz tarayıcıdan `http://localhost:3000` adresine gidebilirsiniz.

---

## 🛡️ 5. GELECEĞİMİZ (Scaling)
Sistem o kadar modüler tasarlandı ki ileride **Turborepo** komutlarıyla Cloudflare vb. yapılara çok rahat atılabilir. Admin Panel (`apps/web/src/app/admin/moderation`) içinden kullanıcıların "Diagnostic Test" başarılarını inceleyip anlık müdahale edebilir, platformu elinizde bir Oyun Hamuru gibi yoğurabilirsiniz. 

*Siz dünyayı değiştirecek bir platform hayal ettiniz, biz ise onun en sağlam çelikten dökülmüş motorunu inşa ettik. Bol şans "Rukiye Ekinci"!*
