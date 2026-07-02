# MAFR SMP Survival Economy Session 2 - Official Website ⚡

Website Landing Page informatif berskala industri yang profesional, interaktif, dan berkinerja tinggi untuk server Minecraft **MAFR SMP Survival Economy Session 2** (Java & Bedrock). 

Dibuat dengan memprioritaskan estetika **Cyber Neon Electric & Violet-Blue Glow**, performa optimal, serta kepatuhan penuh terhadap data resmi server.

---

## 🎨 Fitur Utama & Keunggulan

- **Cyber Neon Electric Theme**: Estetika modern dengan paduan gradasi neon violet-blue yang dinamis di atas latar belakang hitam pekat (*pure black*).
- **Fully Responsive & Fluid Layout**: Berfungsi dengan presisi di berbagai ukuran device (HP, tablet, laptop, desktop ultra-wide).
- **Modern Interactions**: Animasi masuk halus (*fade-in*, *scale-up*) menggunakan **Motion (Framer Motion)** dengan staggered list.
- **Watermark Pengembang (RAN DEV)**: Promosi tegas pengembang web yang elegan di bagian paling atas dan bawah website.
- **Copy-to-Clipboard & Toast**: Salin IP server dalam satu kali klik dengan konfirmasi notifikasi Toast interaktif.
- **SEO & Performance Ready**: Dilengkapi Schema.org JSON-LD, Open Graph, robots.txt, sitemap.xml, serta konfigurasi optimasi Lighthouse terbaik.

---

## 📂 Struktur Proyek

```bash
/public
  ├── logo.png         # Logo resmi MAFR SMP (Cyber Neon MS)
  ├── hero-bg.webp     # Background cinematic survival Minecraft
  ├── robots.txt       # Konfigurasi crawler SEO
  └── sitemap.xml      # Struktur halaman sitemap untuk search engine
/src
  ├── config
  │   └── site.ts      # Pusat file konfigurasi statis tunggal (IP, kontak, rank, dll)
  ├── components
  │   ├── Header.tsx   # Sticky Navigation & Watermark Atas
  │   ├── Hero.tsx     # Hero banner, branding & salin IP
  │   ├── WorldSection.tsx # Kartu interaktif dunia Survival, AFK, PVP
  │   ├── RulesSection.tsx # Regulasi server & Catatan X-Ray
  │   ├── StaffSection.tsx # Manajemen Tim (Owner & Admin)
  │   ├── StoreSection.tsx # Fathur Store & Tingkatan Rank
  │   ├── SocialSection.tsx # Hub Komunitas (Discord, WA, TikTok)
  │   └── Footer.tsx   # Watermark Bawah & Copyright
  ├── App.tsx          # State manager, scroll progress & toast notification
  ├── index.css        # Impor Google Fonts & konfigurasi custom @theme Tailwind v4
  └── main.tsx         # Entry point aplikasi React
```

---

## ⚙️ Panduan Instalasi Lokal

Ikuti langkah-langkah berikut untuk menjalankan website di komputer Anda:

1. **Clone repositori** atau ekstrak file ZIP proyek ini.
2. **Buka terminal** di folder proyek Anda.
3. **Instal seluruh dependensi** menggunakan npm:
   ```bash
   npm install
   ```
4. **Jalankan dev server**:
   ```bash
   npm run dev
   ```
5. **Buka browser** dan akses URL `http://localhost:3000` (atau port yang tertera pada terminal).

---

## ✏️ Panduan Kustomisasi & Modifikasi

### 1. Mengubah Data Server & Kontak (Satu File Terpusat)
Semua konfigurasi statis dipusatkan di file `src/config/site.ts`. Anda dapat mengedit nama server, IP, port, nomor WhatsApp pembelian rank, link sosial media, hingga watermark pengembang di sini:
```typescript
// src/config/site.ts
export const siteConfig = {
  name: "MAFR SMP",
  title: "MAFR SMP | Survival Economy Sesion 2...",
  server: {
    bedrock: {
      ip: "mafrsmp.my.id",
      port: 25531
    },
    java: {
      ip: "mafrsmp.my.id:25551"
    }
    // ... data lainnya
  }
}
```

### 2. Memodifikasi Warna Tema (Tailwind CSS v4)
Kami menggunakan **Tailwind CSS v4** dengan sistem `@theme` berbasis CSS Custom Variables. Untuk memodifikasi warna neon violet-blue, silakan buka file `src/index.css` dan ganti kode hex berikut:
```css
/* src/index.css */
@theme {
  --color-cyber-blue: #00f0ff;    /* Ganti dengan warna biru elektrik baru */
  --color-cyber-purple: #bd00ff;  /* Ganti dengan warna ungu cyber baru */
  --color-cyber-violet: #8b5cf6;  /* Warna violet transisi */
  --color-dark-obsidian: #0a0a0f; /* Background card */
  --color-dark-velvet: #030305;   /* Background section sekunder */
}
```

### 3. Mengganti File Gambar di Folder `/public`
Cukup gantikan file di folder `public/` dengan nama dan ekstensi yang sama agar tidak merusak path tautan:
- **Logo Utama**: Ganti file `public/logo.png` dengan logo server milik Anda (rekomendasi: format `.png` transparan, 1:1).
- **Background Utama**: Ganti file `public/hero-bg.webp` dengan gambar background Minecraft bernuansa cinematic (rekomendasi: format `.webp`, 16:9).

---

## 🚀 Panduan Deploy Instan ke Vercel

Pemilik server dapat meluncurkan website ini ke internet secara gratis dalam waktu kurang dari 2 menit menggunakan Vercel:

1. **Unggah proyek** ini ke akun GitHub, GitLab, atau Bitbucket Anda.
2. **Buka Vercel Dashboard** (akses [vercel.com](https://vercel.com)) dan masuk menggunakan akun Git Anda.
3. Klik tombol **"Add New"** -> **"Project"**.
4. **Import repositori** proyek website MAFR SMP yang telah diunggah.
5. Pada bagian **Build & Development Settings**, Vercel akan otomatis mendeteksi konfigurasi **Vite** secara instan.
6. Klik tombol **"Deploy"**.
7. Selesai! Website Anda siap diakses secara global dengan domain gratis `.vercel.app` (Anda juga dapat menghubungkan domain custom `.my.id` Anda di menu Settings -> Domains).

---

## 📄 Lisensi

Proyek ini dilisensikan di bawah lisensi **MIT**. Anda bebas memodifikasi, mendistribusikan, dan memanfaatkannya untuk kebutuhan server Minecraft Anda.

---
*Developed with ❤️ by **RAN DEV**.*
