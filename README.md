# Oğuzhan Sancar | Portfolyo

React (Vite) + Node.js (Express) ile full-stack portfolyo.

## Çalıştırma
```bash
npm run install:all     # tüm bağımlılıkları kurar
cp server/.env.example server/.env   # isteğe bağlı
npm run dev             # site: http://localhost:5173  |  API: http://localhost:5000
```

## Yayına alma (tek sunucu)
```bash
npm run build && npm start   # Express, derlenmiş siteyi de sunar
```

## API
- `GET /api/profile` profil, beceriler, deneyim (server/profile.js)
- `GET /api/projects` projeler (server/profile.js)
- `GET /api/repos` GitHub'daki son repolar (10 dk önbellekli)
- `POST /api/contact` iletişim formu, server/data/messages.json dosyasına yazar
- `GET /api/messages` mesajları listeler (header: `x-admin-token`)

İçeriği değiştirmek için `server/profile.js` dosyasını düzenle.
