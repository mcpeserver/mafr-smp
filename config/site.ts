export const siteConfig = {
  name: "MAFR SMP",
  title: "MAFR SMP | Survival Economy Sesion 2 - Official Website",
  description: "Selamat datang di MAFR SMP Sesion 2. Server Minecraft Survival Economy Java & Bedrock. Jelajahi world survival, afk coins, dan pvp arena.",
  keywords: "MAFR SMP, Minecraft, Server Minecraft, Survival Economy, Java, Bedrock, Minecraft Indonesia, FATHUR STORE, RAN DEV",
  domain: "mafrsmp.my.id",
  baseUrl: "https://mafrsmp.my.id",
  copyright: "© 2026 MAFR SMP. All rights reserved.",
  createdAt: "15 Maret 2026",
  logo: "/logo.png",
  heroBackground: "/hero-bg.jpg",
  themeColor: "#bd00ff",
  
  server: {
    type: "Survival Economy Sesion 2",
    bedrock: {
      ip: "mafrsmp.my.id",
      port: 25531
    },
    java: {
      ip: "mafrsmp.my.id:25551"
    },
    worlds: [
      { name: "Survival", description: "Dunia survival utama dengan sistem ekonomi seimbang dan perlindungan klaim lahan.", icon: "Pickaxe" },
      { name: "AFK Coins", description: "Area khusus untuk mendapatkan koin pasif saat Anda sedang sibuk di dunia nyata.", icon: "Gem" },
      { name: "PVP Arena", description: "Tunjukkan keahlian bertarung Anda melawan player lain secara adil dan seru.", icon: "Swords" }
    ]
  },
  
  staff: {
    owner: { name: "@fathur", ingame: "FATHURken", discord: "fathurken" },
    admin: [
      { name: "@chawal", role: "Administrasi" },
      { name: "@flin", role: "Urusin Server" },
      { name: "@ek_d", role: "Urusin Server" }
    ]
  },
  
  ranks: [
    { name: "ELITE", price: "Rp 15.000", features: ["Kit Elite", "Warna Chat Kuning", "3x Set Home"] },
    { name: "EPIC", price: "Rp 30.000", features: ["Kit Epic", "Warna Chat Hijau", "Fly di Lobby", "5x Set Home"] },
    { name: "LEGEND", price: "Rp 50.000", features: ["Kit Legend", "Warna Chat Biru", "Fly Everywhere", "10x Set Home"] },
    { name: "ZENITH", price: "Rp 75.000", features: ["Kit Zenith", "Warna Chat Ungu", "Custom Nickname", "Unlimited Set Home"] },
    { name: "IMMORTAL 👑", price: "Rp 100.000", features: ["Kit Immortal", "Warna Chat Rainbow", "Semua Fitur Terbuka", "VVIP Treatment"] }
  ],
  
  links: {
    discord: "https://discord.gg/AMU2H895W",
    whatsappGroup: "https://chat.whatsapp.com/Fi6AgxpOpmDKgW2kzP9mgy?s=cl&p=a&mlu=1",
    tiktok: "https://tiktok.com/@mafrsmpid"
  },
  
  store: {
    name: "FATHUR STORE",
    contacts: ["+62 857-2109-5215", "085746485385"],
    note: "Masih kepo? silahkan tanya admin 😹"
  },
  
  developer: {
    name: "RAN DEV",
    whatsapp: "0895602592430",
    pitch: "Ingin buat website profesional seperti ini? Hubungi kami!"
  },
  
  watermark: {
    top: "Developed by RAN DEV (WhatsApp: 0895602592430) — Ingin membuat website profesional seperti ini? Hubungi kami!",
    footer: "Website dikembangkan oleh RAN DEV (WhatsApp: 0895602592430)."
  },

  metadata: {
    title: "MAFR SMP | Landing Page Informasi Resmi",
    description: "Website resmi Server Minecraft MAFR SMP. Menampilkan info IP, port, rules, staff, rank, dan toko resmi.",
    ogImage: "/og-image.webp"
  }
};
