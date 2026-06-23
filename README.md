# Birthday Surprise 🎁

Halaman kejutan ulang tahun interaktif — kado yang bisa diketuk untuk dibuka, confetti, balon, foto profil dengan bingkai orbit berputar, dan pesan ucapan dengan efek mengetik.

## Instalasi

```bash
npm install
```

## Jalankan di lokal

```bash
npm run dev
```

Lalu buka link yang muncul di terminal (biasanya `http://localhost:5173`).

## Build untuk produksi

```bash
npm run build
```

Hasil build ada di folder `dist/`, siap di-deploy ke Vercel, Netlify, atau hosting statis lainnya.

## Cara kustomisasi

Semua yang perlu diubah ada di satu file: **`src/config.js`**

```js
export const CONFIG = {
  name: "Sayang",        // ganti dengan nama yang ulang tahun
  message: "...",        // ganti pesan ucapan
  signature: "...",       // ganti tanda tangan
  photoUrl: "",           // isi dengan foto profil
};
```

### Mengganti foto profil

1. Taruh file foto kamu di folder `src/assets/` (misal: `src/assets/foto.jpg`)
2. Di `src/config.js`, tambahkan import di baris paling atas:
   ```js
   import fotoProfil from "./assets/foto.jpg";
   ```
3. Ganti `photoUrl: ""` jadi `photoUrl: fotoProfil`

Kalau `photoUrl` dikosongkan, otomatis muncul ikon placeholder bulat.

## Struktur folder

```
src/
  assets/          → tempat menaruh foto profil
  components/
    GiftBox.jsx    → kotak kado yang bisa diketuk
    Card.jsx       → kartu ucapan + foto + pesan + tombol confetti
    BalloonLayer.jsx → animasi balon naik
  hooks/
    useConfetti.js   → logic partikel confetti (canvas)
    useTypewriter.js → efek mengetik pada pesan
  config.js        → SEMUA konten yang bisa diubah (nama, pesan, foto)
  App.jsx          → komponen utama, menggabungkan semua bagian
  index.css        → semua styling
  main.jsx         → entry point React
```
