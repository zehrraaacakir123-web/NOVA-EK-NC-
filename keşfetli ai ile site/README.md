# Adaptif Öğrenme Sosyal Ağı Projesi

Bu proje çok katmanlı, adaptif (kullanıcının öğrenme durumuna göre şekillenen) bir sosyal ağ platformudur. Öğrenme boşluklarını analiz eden ve araya AI destekli quiz/oyun/açıklamalar yerleştiren akıllı bir Instagram benzeri akış sunar.

## Monorepo Yapısı

- `apps/web`: Sistem kullanıcı arayüzü (Next.js)
- `apps/api`: Çekirdek Backend Servisi (Node.js/Express)
- Geliştirme sürecinin ilerleyen fazlarında `apps/admin` (Yönetim Paneli) ve `apps/ai-orchestrator` eklenecektir.

## Kurulum ve Çalıştırma Seçenekleri

Sisteminizde `npm` (Node.js) yüklü bulunamadı. Lütfen öncelikle [Node.js](https://nodejs.org/) yükleyin. Ardından aşağıdaki adımlarla projeyi başlatabilirsiniz:

```bash
# Bağımlılıkları yükle
npm install

# İstemci uygulamasını geliştirici modunda başlat
cd apps/web
npm run dev
```
