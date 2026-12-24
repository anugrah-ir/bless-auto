export const siteConfig = {
  brandName: "Bless Auto",
  legalTitle: "Bless Auto — Bengkel Spesialis Kaki-Kaki Mobil Surakarta",
  taglinePrimary: "Kaki-Kaki Sehat, Perjalanan Lebih Aman",
  taglineSecondary: "Mobil Sehat, Aktivitas Lancar!",
  description:
    "Bengkel spesialis kaki-kaki mobil di Mojosongo, Jebres, Surakarta. Melayani servis racksteer, engine mounting, shock absorber, ball joint, tie rod, stabilizer, bushing, dan bearing roda. Pengerjaan cepat, presisi, dan bergaransi.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://blessauto.id",
  address: {
    full: "Jl. Mr. Sartono, Mojosongo, Kec. Jebres, Kota Surakarta, Jawa Tengah 57127",
    street: "Jl. Mr. Sartono, Mojosongo",
    district: "Kec. Jebres",
    city: "Kota Surakarta",
    province: "Jawa Tengah",
    postalCode: "57127",
    country: "ID",
  },
  // TODO_OWNER: Perbarui email dan media sosial resmi sebelum launch
  contact: {
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6285111241168",
    phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "+62 851-1124-1168",
    email: "halo@blessauto.id",
    instagramUrl:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
      "https://instagram.com/blessauto.solo",
  },
  // TODO_OWNER: Sesuaikan jam operasional aktual (termasuk jadwal Minggu dan hari libur nasional)
  hours: [
    { days: "Senin – Sabtu", time: "08.00 – 17.00 WIB" },
    { days: "Minggu & Hari Libur", time: "Tutup / Dengan Perjanjian" },
  ],
  maps: {
    directUrl:
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL ||
      "https://maps.app.goo.gl/SDvREfddvdHbhUWy5",
    embedUrl:
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ||
      "https://www.google.com/maps?q=-7.5514773,110.8382743+(Bless+Auto+Surakarta)&z=17&output=embed",
  },
  serviceAreas: [
    "Surakarta",
    "Solo",
    "Karanganyar",
    "Sukoharjo",
    "Boyolali",
    "Sragen",
    "Klaten",
  ],
} as const;
