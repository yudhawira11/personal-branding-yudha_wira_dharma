# Fullstack React + Laravel (Vite) Template

Struktur template ini digabung dalam satu folder (tanpa subfolder frontend/backend).
Folder tetap memuat struktur standar Laravel dan React sekaligus.

## Menjalankan Lokal (Laragon)

1) Siapkan domain Laragon
- Buat project di Laragon lalu pastikan host `api.test` dan `app.test` tersedia.
- Jalankan Laragon (Apache/Nginx + MySQL).

2) Backend + Frontend sekaligus (recommended)
- `composer install`
- `npm install`
- `cp .env.example .env`
- Set `APP_KEY`, `APP_URL=http://api.test`, `FRONTEND_URL=http://app.test`, `DB_*`
- `php artisan key:generate`
- `php artisan migrate`
- `npm run dev`

3) Menjalankan terpisah (opsional)
- Backend: `npm run dev:backend`
- Frontend: `npm run dev:frontend`

## Catatan
- Pastikan `FRONTEND_URL` di backend sesuai domain frontend.
- `VITE_API_BASE_URL` di frontend harus mengarah ke backend.
