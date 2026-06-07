# Kahfi Studio — Premium Personal Portfolio

Website portfolio eksklusif dan premium untuk **Abdul Azis Al Kahfi (Kahfi)** — Digital Designer & Creative Web Builder. Website ini dibangun dengan konsep **Luxury Minimalism** yang menonjolkan profesionalitas, kepercayaan, dan estetika tinggi.

Dibangun dengan **React**, **Vite**, **Tailwind CSS**, dan **Framer Motion**.

## Fitur Utama
- **Luxury Minimalism Design**: Tampilan elegan dengan background dark navy/charcoal dan aksen gold/ivory.
- **Konfigurasi Terpusat**: Semua data website dikendalikan dari satu file (`src/data/siteData.js`).
- **Animasi Halus**: Transisi, efek scroll, dan hover premium menggunakan Framer Motion.
- **Responsif Sempurna**: Tampilan yang dioptimalkan untuk mobile (Instagram/WhatsApp link).
- **Glassmorphism**: Penggunaan panel kaca transparan yang halus untuk menambah kesan premium.

## Prasyarat
Pastikan Anda telah menginstal:
- **Node.js** (versi 18 atau terbaru disarankan)
- **NPM** atau **Yarn**

## Cara Install
1. Clone repositori ini atau download source code.
2. Buka terminal dan arahkan ke folder proyek.
3. Jalankan perintah instalasi:
   ```bash
   npm install
   ```

## Cara Menjalankan Project
Untuk menjalankan website di mode pengembangan lokal:
```bash
npm run dev
```
Buka browser dan akses `http://localhost:5173`.

## Cara Mengganti Data (Nama, Role, Project, dll)
Semua konten teks, gambar, skill, project, dan layanan berada di satu tempat agar mudah diedit tanpa menyentuh kode komponen.
1. Buka file **`src/data/siteData.js`**.
2. Anda akan melihat objek JavaScript seperti `personal`, `contact`, `skills`, `experience`, `projects`, `services`, dan `pricing`.
3. Ganti teks atau data sesuai keinginan Anda. Website akan langsung terupdate (jika server sedang berjalan).

## Cara Mengganti Link WhatsApp & Sosial Media
1. Buka file **`src/data/siteData.js`**.
2. Cari bagian `contact`.
3. Ganti nilai pada:
   - `whatsapp: '6281234567890'` (Gunakan kode negara tanpa '+')
   - `instagram: 'https://instagram.com/...'`
   - `linkedin: 'https://linkedin.com/...'`

## Cara Mengganti Harga Paket
1. Buka file **`src/data/siteData.js`**.
2. Cari array `pricing`.
3. Ubah `price`, `name`, `features`, atau tandai paket sebagai `isPopular` atau `isExclusive`.

## Cara Mengganti Tema
Secara default, website menggunakan tema `luxury`. Anda dapat mengubahnya ke mode lain jika ingin mencoba nuansa berbeda.
1. Buka file **`src/data/siteData.js`**.
2. Ubah properti `theme: 'luxury'` menjadi `'minimal'` (putih/bersih) atau `'soft'` (krem/sage).

## Cara Deploy ke Vercel
Vercel adalah cara termudah dan tercepat untuk meluncurkan website Vite/React.
1. Buat akun di [Vercel](https://vercel.com).
2. Push repositori ini ke GitHub Anda.
3. Di dashboard Vercel, klik **"Add New"** > **"Project"**.
4. Import repositori GitHub Anda.
5. Vercel akan otomatis mengenali proyek sebagai Vite.
6. Klik **"Deploy"**.
7. Selesai! Website portofolio premium Anda kini online.

---
*Didesain dan dikembangkan untuk Kahfi Studio.*
