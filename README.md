# Gizli Chat App

TikTok görünüşlü gizli realtime mesaj sistemi.

## Necə işləyir

1. **Splash ekran** (1 saniyə) - Yağışlı gecə səhnəsi
2. **TikTok login səhifəsi** - Birə bir kopyası
3. **Mesaj formu** - Ad + Gizli mesaj (şifrə sahəsindən yazılır)
4. **Admin panel** - `/admin` - Bütün mesajları realtime görürsən

## Admin Girişi

URL: `https://your-app.onrender.com/admin`
- Sual işarəsine (?) bas
- Ad: `FATİMƏ1618`
- Şifrə: `majorursa0618`

## Render.com Deploy

1. [render.com](https://render.com) açın
2. **New Web Service** → GitHub repo seçin: `guyu6821-gif/jhcdas`
3. Settings:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node
4. Deploy edin

## Tech Stack

- Node.js + Express
- Socket.IO (realtime)
- Vanilla HTML/CSS/JS
