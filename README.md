# Master360

Remont ustalari uchun reklama sayti, portfolio, 360 virtual ko'rish va admin panel starter loyihasi.

To'liq TZ: [docs/TECHNICAL_SPEC.md](docs/TECHNICAL_SPEC.md)

360 viewer qarori: [docs/360_VIEWER_DECISION.md](docs/360_VIEWER_DECISION.md)

## Stack

- Backend: Laravel 12 REST API
- Auth: Laravel Sanctum
- Frontend: Next.js 14, React, TypeScript, Tailwind CSS
- 360 viewer: Photo Sphere Viewer
- Database: MySQL uchun tayyor, lokal tekshiruvda SQLite ham ishlaydi
- Lead notification: Telegram Bot API

## Tuzilma

```text
backend/   Laravel API, migrations, models, routes
frontend/  Next.js UI, public pages, admin skeleton, 360 viewer component
```

## Ishga tushirish

Backend:

```bash
cd backend
composer install
php artisan migrate
php artisan serve
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

URL:

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/api/health

## Muhim env sozlamalar

Backend `.env.example` MySQL uchun tayyorlangan:

```env
DB_CONNECTION=mysql
DB_DATABASE=master360
DB_USERNAME=root
DB_PASSWORD=
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
```

Frontend:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

Node uchun tavsiya: 20 LTS. Hozirgi Next 14.2.35 Node 18.17 bilan ishlaydi, lekin ayrim eslint dependencylari 18.18+ haqida ogohlantiradi.
