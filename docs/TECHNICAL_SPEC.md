# Master360 Texnik Topshiriq

## Loyiha

Master360 — remont/molyar ustalari uchun reklama sayti, portfolio, 360 virtual ko‘rish va admin panel.

## Maqsad

Usta yoki brigada o‘z xizmatlari, ish namunalari, narxlari, oldin/keyin rasmlari va 360 obyektlarini sayt orqali mijozlarga ko‘rsatadi. Mijoz forma, Telegram, WhatsApp yoki telefon orqali ariza qoldiradi.

## Texnologiya

- Frontend: React, Tailwind CSS, responsive dizayn
- Backend: Laravel, REST API
- Database: MySQL
- 360 viewer: Photo Sphere Viewer
- Rasm optimizatsiyasi: WebP
- Bildirishnoma: Telegram Bot API

## Foydalanuvchi Qismi

### Bosh Sahifa

- hero blok
- xizmatlar
- ish jarayoni
- portfolio preview
- 360 demo
- mijoz fikrlari
- aloqa formasi

### Xizmatlar

- molyar ishlari
- shpaklyovka
- bo‘yoq
- oboy
- dekorativ remont
- kafel/metlax kategoriyasi, kerak bo‘lsa

### Portfolio

- obyekt nomi
- shahar yoki manzil
- maydon
- ish muddati
- narx yoki “kelishiladi”
- oldin/keyin rasmlar
- 360 ko‘rish tugmasi

### 360 Ko‘rish

- panorama viewer
- xona nomi
- hotspotlar orqali xonadan xonaga o‘tish
- markerlar: material, izoh, narx, CTA
- fullscreen
- mobil va gyroscope qo‘llab-quvvatlovi

### Narxlar

- xizmat nomi
- boshlang‘ich narx
- birlik: m², dona, xona, loyiha
- “aniq narx uchun bog‘laning” CTA

### Aloqa

- telefon
- Telegram
- WhatsApp
- xarita
- ariza formasi

## Admin Panel

Admin quyidagilarni boshqaradi:

- login/logout
- dashboard statistikasi
- xizmatlar CRUD
- portfolio CRUD
- oldin/keyin rasmlar
- 360 panorama obyektlari
- hotspot va markerlar
- narxlar
- mijoz arizalari
- sayt sozlamalari
- telefon, Telegram, WhatsApp, manzil
- SEO title, description, keywords
- rasm yuklash va WebP optimizatsiya

## Asosiy Database Modellar

- users
- services
- service_categories
- portfolios
- portfolio_images
- before_after_images
- tours
- tour_scenes
- tour_hotspots
- tour_markers
- prices
- leads
- testimonials
- site_settings
- seo_settings

## Integratsiyalar

- Telegram botga yangi ariza yuborish
- WhatsApp havola orqali bog‘lanish
- Google Maps yoki Yandex Maps
- Google Analytics yoki Yandex Metrika
- SEO-friendly URL: `/xizmatlar`, `/portfolio`, `/360-tour/zal-remont`

## 360 Viewer Tanlovi

360 virtual ko‘rish uchun professional variant sifatida Photo Sphere Viewer tanlangan. Batafsil qaror: [360_VIEWER_DECISION.md](360_VIEWER_DECISION.md).

## MVP Chegarasi

Birinchi versiyada shular yetarli:

- bosh sahifa
- xizmatlar
- portfolio
- bitta yoki ko‘p xonali 360 viewer
- aloqa formasi
- Telegram bot xabarnoma
- admin panelda xizmat, portfolio, 360 obyekt va arizalarni boshqarish
