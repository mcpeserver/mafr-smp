# MAFR SMP Survival Economy Session 2 - Official Website ⚡

Website Landing Page Resmi berstandar industri berskala besar yang profesional, interaktif, ringan, cepat, dan berkinerja tinggi untuk server Minecraft **MAFR SMP Survival Economy Session 2** (Java & Bedrock).

Dibuat dengan memprioritaskan estetika **Cyber Neon Electric & Violet-Blue Glow**, performa optimal, SEO kelas satu, serta kepatuhan penuh terhadap data resmi server.

---

## 📸 Preview Website & Estetika Visual
- **Tema Visual**: *Cyber Futuristic, Electric Neon, Dark Space, Purple Nebula, Blue Neon Glow, Premium Minecraft Community*.
- **Palet Warna**: Latar belakang hitam pekat (*pure black*, *deep obsidian*), berpaut dengan aksen biru neon listrik (*electric blue*) dan ungu bercahaya (*cyber purple*) untuk melahirkan gradien nebula kosmik yang menawan.
- **Glassmorphism**: Lapisan antarmuka semi-transparan dengan border redup berkilau (*border glow*) dan bayangan lembut (*soft shadow*) yang premium.

---

## 🎨 Fitur Utama Landing Page

- **Developed by RAN DEV Top & Footer Watermark**: Terintegrasi penuh dengan config statis terpusat untuk menampilkan info promosi pengembang profesional.
- **Dynamic Sticky Navbar**: Navigasi responsif dengan efek glassmorphic blur dinamis saat digulir (*scrolled*).
- **Hero & Cinematic Banner**: Background Minecraft sinematik survival neon dengan logo floating interaktif beranimasi gelombang halus.
- **Salin IP & Toast**: Tombol salin satu klik (*One-Click Copy*) untuk IP Java & Bedrock (disertai Port) yang secara otomatis menampilkan notifikasi Toast kustom yang modern.
- **Worlds Explorer Card Layout**: Menampilkan seluruh dunia aktif yang tersedia secara interaktif (Survival, AFK Coins, PVP Arena).
- **Official Rules List with Interactive Accents**: Menampilkan peraturan resmi server lengkap dengan kartu khusus "boleh xray asal tidak ketahuan 😹" dan "hanya grup chat".
- **Dynamic Staff Grid Layout**: Kartu manajemen tim pengelola resmi (Owner & Admin) dengan efek bayangan neon glow.
- **Fathur Store & Ranks Tiering**: Etalase tingkatan rank resmi yang rapi (Elite, Epic, Legend, Zenith, Immortal) lengkap dengan harga, fitur unggulan, dan tombol kontak langsung WhatsApp.
- **Social Hub Community Cards**: Integrasi interaktif dengan tautan resmi Discord, WhatsApp Group, dan TikTok.
- **Scroll Progress & Back To Top**: Indikator persentase pembacaan halaman di bagian paling atas dan tombol kembali ke atas mengambang dengan transisi Framer Motion.

---

## 🛠️ Tech Stack & Dependensi Modern
- **React 19** & **TypeScript (Strict Mode)**
- **Vite 6** (untuk pengembangan lokal super cepat dan penyajian static SPA yang sangat efisien)
- **Tailwind CSS v4** (penerus engine CSS modern tercepat)
- **Motion (Framer Motion)** (untuk micro-animations, ripple-effects, dan transisi layout yang menawan)
- **Lucide React** (ikon vektor berkontras tinggi berkinerja tinggi)
- **Next.js 15 App Router Ready**: Menyediakan struktur folder duplikat `/app` kompatibel penuh dengan Next.js App Router agar Anda dapat memindahkannya langsung jika ingin dikonversi ke Next.js di kemudian hari.

---

## 📂 Struktur Folder Proyek
```bash
├── /app                       # Struktur Next.js 15 App Router (Compatibility Layer)
│   ├── layout.tsx             # Server Layout Next.js
│   └── page.tsx               # Client Page Wrapper Next.js
├── /config                    # Folder Konfigurasi Terpusat Global
│   └── site.ts                # File Data Konfigurasi Tunggal Terpusat
├── /public                    # Aset Statis Global Aplikasi
│   ├── logo.png               # Logo Resmi MAFR SMP "MS" Cyber Neon
│   ├── hero-bg.jpg            # Latar Belakang Sinematik Survival Minecraft
│   ├── robots.txt             # Aturan Crawler Web Crawler SEO
│   ├── sitemap.xml            # XML Sitemap SEO Google Search Console
│   └── manifest.webmanifest   # PWA Web Manifest Aplikasi
├── /src                       # Sumber Kode Utama Aplikasi React SPA (Active Environment)
│   ├── components             # Kumpulan Modul Komponen Antarmuka Reusable
│   │   ├── BackToTop.tsx      # Tombol Scroll Ke Atas Mengambang
│   │   ├── Footer.tsx         # Footer Resmi & Watermark Pengembang Bawah
│   │   ├── Header.tsx         # Sticky Navbar & Watermark Pengembang Atas
│   │   ├── Hero.tsx           # Hero Banner, Floating Logo, & Call To Actions
│   │   ├── Logo.tsx           # Komponen Render Logo dengan Fallback SVG Cyber
│   │   ├── RulesSection.tsx   # Daftar Aturan & Catatan Penting
│   │   ├── ScrollProgress.tsx # Indikator Progres Scroll Halaman
│   │   ├── ServerInfo.tsx     # Informasi Koneksi IP & Port Java/Bedrock
│   │   ├── SocialSection.tsx  # Hub Komunitas Resmi
│   │   ├── StaffSection.tsx   # Anggota Pengelola Server (Owner & Admin)
│   │   └── StoreSection.tsx   # Toko Resmi Ranks & Kontak Direct WhatsApp
│   ├── config
│   │   └── site.ts            # Duplikat Referensi Konfigurasi Lokal
│   ├── App.tsx                # Pusat State Layout & Notifikasi Toast
│   ├── index.css              # Custom Font Impor & Definisikan Variabel Tema Tailwind CSS v4
│   └── main.tsx               # Entrypoint Inisialisasi React DOM
├── components.json            # Konfigurasi Standar shadcn/ui
├── eslint.config.js           # Pengaturan Linter Standard Kode TypeScript
├── LICENSE                    # Dokumen Lisensi Resmi MIT
├── next.config.ts             # Konfigurasi Next.js 15 Build
├── package.json               # Manajemen Paket Dependensi & Skrip Build
├── tailwind.config.ts         # Kompatibilitas Framework Tailwind CSS v4
├── tsconfig.json              # Konfigurasi Compiler TypeScript Strict
└── vite.config.ts             # Konfigurasi Engine Bundler Vite
```

---

## ⚙️ Panduan Instalasi & Pengembangan Lokal

### 1. Prasyarat
Pastikan komputer Anda sudah terinstal **Node.js** (versi 18 ke atas disarankan) dan **npm**.

### 2. Langkah Penginstalan
1. **Clone** proyek ini atau unduh file ZIP-nya ke folder lokal Anda.
2. Buka terminal di direktori proyek tersebut.
3. Instal seluruh dependensi yang diperlukan:
   ```bash
   npm install
   ```

### 3. Menjalankan Server Pengembangan (Development Server)
Jalankan perintah berikut untuk meluncurkan server pengembangan lokal:
```bash
npm run dev
```
Aplikasi akan aktif di alamat `http://localhost:3000`. Halaman akan otomatis diperbarui (*hot reload*) jika Anda mengubah isi file kode sumber.

### 4. Melakukan Build Production
Untuk mengompilasi aplikasi menjadi file statis siap sebar (*production-ready bundle*):
```bash
npm run build
```
Hasil kompilasi akan berada di direktori `dist/`, yang siap Anda unggah ke platform penyedia hosting statis seperti Vercel, Netlify, atau GitHub Pages.

---

## ✏️ Panduan Kustomisasi Lengkap

### Cara Mengubah config/site.ts
Semua informasi teks, IP, port, nama staf, harga rank, kontak WhatsApp, tautan sosial media, hingga teks watermark terpusat pada file `/config/site.ts` (dan duplikatnya di `/src/config/site.ts`).
**Dilarang keras mengubah secara langsung (*hardcoding*) data di dalam komponen visual.** Cukup ubah nilainya di file konfigurasi ini:

```typescript
export const siteConfig = {
  name: "MAFR SMP",
  title: "MAFR SMP | Survival Economy Sesion 2...",
  // Ubah IP Server di Sini:
  server: {
    type: "Survival Economy Sesion 2",
    bedrock: {
      ip: "mafrsmp.my.id",
      port: 25531
    },
    java: {
      ip: "mafrsmp.my.id:25551"
    }
  },
  // Ubah Kontak Admin WhatsApp untuk Pembelian Rank:
  store: {
    name: "FATHUR STORE",
    contacts: ["+62 857-2109-5215", "085746485385"],
    note: "Masih kepo? silahkan tanya admin 😹"
  }
};
```

### Cara Mengganti Logo Utama Server
1. Siapkan file logo server Anda dalam format `.png` dengan ukuran minimum `512x512` piksel (transparan lebih disukai).
2. Simpan file tersebut di dalam folder `/public` dengan nama `logo.png` (timpa file lama).
3. Komponen `<Logo />` juga dilengkapi dengan fallback SVG berkinerja tinggi yang modern jika file `logo.png` gagal dimuat.

### Cara Mengganti Background Hero
1. Siapkan foto/ilustrasi tangkapan layar Minecraft sinematik Anda.
2. Simpan file tersebut di folder `/public` dengan nama `hero-bg.jpg` (timpa file lama).

### Cara Mengganti Warna Tema Aplikasi
Kami menggunakan konfigurasi modern **Tailwind CSS v4** yang diintegrasikan langsung dalam CSS Global. Untuk mengubah pancaran warna neon, silakan edit file `/src/index.css` pada bagian `@theme`:
```css
@theme {
  --color-cyber-purple: #bd00ff; /* Ganti dengan Hex Warna Ungu baru Anda */
  --color-cyber-blue: #00f0ff;   /* Ganti dengan Hex Warna Biru baru Anda */
  --color-dark-obsidian: #0a0a0c;
}
```

### Cara Mengganti Metadata SEO
Untuk menyesuaikan tampilan halaman Anda di pencarian Google, buka `/config/site.ts` atau `/src/config/site.ts` dan ubah isinya pada kolom metadata:
```typescript
  metadata: {
    title: "MAFR SMP | Landing Page Informasi Resmi",
    description: "Website resmi Server Minecraft MAFR SMP. Menampilkan info IP, port, rules, staff, rank, dan toko resmi.",
    ogImage: "/og-image.webp"
  }
```

---

## 🚀 Panduan Deploy Instan ke Vercel

Meluncurkan landing page MAFR SMP ini ke internet secara online dapat dilakukan dalam waktu kurang dari 2 menit secara gratis melalui Vercel:

1. Buat akun di [Vercel](https://vercel.com) jika belum memiliki.
2. Hubungkan akun Vercel Anda dengan GitHub/GitLab.
3. Push kode proyek ini ke repositori baru di akun Git Anda.
4. Di dasbor Vercel, klik tombol **"Add New"** -> **"Project"**.
5. Pilih repositori proyek ini lalu klik **"Import"**.
6. Klik tombol **"Deploy"** tanpa mengubah pengaturan konfigurasi default apapun (Vercel akan otomatis mengompilasi bundel statis Vite dengan sangat cepat).
7. Selesai! Website Anda siap diakses melalui tautan subdomain gratis `.vercel.app` yang dapat disambungkan ke domain kustom `.my.id` Anda kapan pun.

---

## 🔍 Troubleshooting (Penyelesaian Masalah)

### 1. Masalah Tipe Modul (ESM) pada PostCSS
Jika Anda mendapatkan error `module is not defined in ES module scope` saat melakukan build produksi, pastikan file `postcss.config.js` di dalam direktori root telah dihapus. Tailwind CSS v4 di Vite sudah berjalan secara bawaan dan tidak membutuhkan konfigurasi PostCSS manual.

### 2. Error pada "TypeScript module not found for 'next'"
Ini terjadi karena file Next.js compatibility layer di-scan oleh TypeScript bawaan. Hal ini telah diatasi dengan menambahkan konfigurasi `"exclude"` di dalam file `tsconfig.json` agar folder `app/`, `next.config.ts`, dan `tailwind.config.ts` diabaikan selama proses build Vite lokal berjalan.

---

## 📄 Lisensi (MIT) & Hak Cipta
Proyek ini dilisensikan di bawah lisensi resmi **MIT**. Anda diizinkan sepenuhnya untuk melakukan kloning, mengedit, memperluas fitur, dan menggunakannya untuk kebutuhan publikasi komersial maupun pribadi server Minecraft Anda secara bebas.

---
*Dikembangkan secara profesional dengan penuh dedikasi oleh **RAN DEV** (WhatsApp: 0895602592430).*
