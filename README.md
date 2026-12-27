# DenDen: Akıllı Hava ve Rota Tavsiyesi

Gideceğin yeri, tarihi ve aktiviteyi seçersin; gerçek hava tahminini yapay zekâya yorumlatıp "uygun", "dikkatli git" ya da "uygun değil" der.
**Canlı demo:** [rota-app-alpha.vercel.app](https://rota-app-alpha.vercel.app)

| Genel değerlendirme ve aktivite tavsiyesi | Gün gün hava ve uygun saatler |
|---|---|
| <img src="docs/tavsiye.png" width="360" alt="Antalya için genel puan, yorum ve kamp tavsiyesi"> | <img src="docs/gunler.png" width="360" alt="Günlere genel bakış ve en uygun saat aralığı"> |

## Özellikler

- **Altı aktivite:** kamp, yüzme, yürüyüş, dağ tırmanma, bisiklet, gezi; her biri ayrı değerlendirilir
- **Hava ve deniz tahmini:** sıcaklık, yağış olasılığı, rüzgâr ve dalga; bugünden başlayarak en fazla 16 gün
- **Yapay zekâ yorumu:** seçilen günlere değinen özet ve hazırlık önerileri
- **Saat aralıkları:** her gün için uygun ve riskli saatler
- **Alternatifler:** aynı uzunlukta daha iyi bir tarih varsa önerir, yakındaki yerleri havasına göre sıralar
- Mobil uyumlu, koyu arayüz

Tavsiyeler bilgi amaçlıdır; yola çıkmadan resmî uyarılara da bakılmalıdır.

## Teknolojiler

- **Arayüz:** React, TypeScript, Vite, Tailwind CSS
- **Sunucu:** Vercel Serverless Functions
- **Yapay zekâ:** Google Gemini API
- **Hava ve deniz:** [Open-Meteo](https://open-meteo.com)
- **Yer arama:** Nominatim (OpenStreetMap)

## Kurulum

Node.js, [Vercel CLI](https://vercel.com/docs/cli) ve ücretsiz bir [Gemini API anahtarı](https://aistudio.google.com/apikey) gerekir.

```bash
npm install
```

Ana klasörde `.env` dosyası oluştur (git'e girmez):

```
GEMINI_API_KEY=kendi_anahtarin
```

```bash
npx vercel dev     # arayüz ve tavsiye fonksiyonu birlikte
```

`npm run dev` yalnızca arayüzü açar; tavsiye üreten `/api/advice` onunla çalışmaz.

## Proje yapısı

```
src/
  App.tsx          ana ekran
  Calendar.tsx     tarih aralığı seçimi
  date.ts          yerel tarih işlemleri
  weather.ts       hava, yer arama ve tavsiye istekleri
api/
  advice.ts        Gemini ile tavsiye üreten fonksiyon
```

## Geliştirici

**Aziz Enes Öztürk** · [GitHub](https://github.com/azizenesozturk) · ozturkazizenes@gmail.com
