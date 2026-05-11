# 360 Viewer Qarori

## Tanlov

Master360 loyihasida 360 virtual ko‘rish uchun final tanlov: **Photo Sphere Viewer**.

## Sabab

Photo Sphere Viewer remont portfolio vitrinasiga mos professional variant:

- Virtual Tour plugin orqali ko‘p xonali tur
- Markers plugin orqali material, izoh, narx va CTA markerlari
- Gallery plugin orqali xonalar ro‘yxati
- Gyroscope plugin orqali mobil qurilmada aylantirib ko‘rish
- Keyinchalik video, tiled/cubemap adapter va Map/Plan pluginlar bilan kengaytirish imkoniyati

## Nega Pannellum Emas

Pannellum bitta xona yoki oddiy demo uchun yaxshi, lekin admin paneldan boshqariladigan markerlar, CTA, galereya va premium virtual tur uchun Photo Sphere Viewer qulayroq.

## Nega Marzipano Emas

Marzipano kuchli virtual tour engine, lekin React + Laravel API + admin panel bilan biznes funksiyalarni tezroq yig‘ish uchun Photo Sphere Viewerning plugin modeli qulayroq.

## Frontend Paketlari

```bash
npm install @photo-sphere-viewer/core \
  @photo-sphere-viewer/virtual-tour-plugin \
  @photo-sphere-viewer/markers-plugin \
  @photo-sphere-viewer/gallery-plugin \
  @photo-sphere-viewer/gyroscope-plugin
```

## Backend Model Mosligi

- `tours`: 360 obyekt, slug, cover image
- `tour_scenes`: xona nomi, panorama fayl, thumbnail, boshlang‘ich yaw/pitch
- `tour_hotspots`: xonadan xonaga o‘tish nuqtalari
- `tour_markers`: material nomi, narx, izoh, CTA va koordinata
- `leads`: mijoz arizalari

Yaw va pitch qiymatlari admin panelda daraja ko‘rinishida kiritiladi, frontend esa ularni Photo Sphere Viewer pozitsiyasiga moslab beradi.
