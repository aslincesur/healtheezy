# Healtheezy

Türkiye odaklı uçtan uca sağlık turizmi deneyim platformu. Havalimanından kliniğe, medikal haritadan kişiselleştirilmiş keşif rotasına kadar hasta yolculuğunu tek panelde planlar.

## Canlı Demo

> GitHub yalnızca kaynak kodu gösterir; **canlı demo için projeyi Vercel'e deploy etmen gerekir.**
>
> Deploy sonrası buraya link ekle: `https://healtheezy.vercel.app`

## Özellikler

- Çok dilli arayüz (TR, EN, DE, AR)
- Hasta dashboard — süreç takibi, belgeler, harita, destek
- Medikal öncelikli akıllı harita (operasyon rotası)
- Kişiselleştirilmiş keşif rotası oluşturucu
- Uçak bileti arama arayüzü
- İnteraktif operasyon timeline'ı

## Teknoloji

- Next.js 16 · React 19 · TypeScript
- next-intl · Tailwind CSS v4
- Leaflet (harita)

## Yerel Çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda [http://localhost:3000/tr](http://localhost:3000/tr) adresini aç.

## Canlı Demo Yayınlama (Vercel — önerilen)

1. Projeyi GitHub'a push et (`healtheezy` klasörünün tamamı)
2. [vercel.com](https://vercel.com) → **Add New Project**
3. GitHub reposunu seç → **Deploy**
4. Oluşan URL'yi README'deki demo satırına yapıştır

Vercel, Next.js projelerini otomatik tanır; ekstra ayar gerekmez.

## Proje Yapısı

```
src/
├── app/[locale]/          # Landing + dashboard
├── components/            # UI bileşenleri
└── lib/                   # Rota & harita verileri
messages/                  # i18n çevirileri
```

## Not

GitHub repo ana sayfasında gördüğün metin bu README dosyasıdır — uygulamanın kendisi değil. Demo göstermek için mutlaka Vercel (veya benzeri) deploy gerekir.
