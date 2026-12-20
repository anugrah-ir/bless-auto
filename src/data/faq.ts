export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: "pengecekan-awal",
    question:
      "Apakah bisa melakukan pengecekan kaki-kaki terlebih dahulu sebelum memutuskan servis?",
    answer:
      "Tentu bisa. Anda dapat menjadwalkan inspeksi & pengecekan kaki-kaki terlebih dahulu agar sumber keluhan benar-benar jelas. Teknisi kami akan menjelaskan temuan serta estimasi biayanya secara transparan sebelum Anda memutuskan tindakan perbaikan.",
  },
  {
    id: "estimasi-durasi",
    question: "Berapa lama estimasi waktu pengerjaan servis kaki-kaki?",
    answer:
      "Inspeksi awal umumnya memakan waktu 30–45 menit. Untuk penggantian komponen seperti shock absorber, engine mounting, ball joint, atau bearing roda biasanya sekitar 1–2,5 jam. Perbaikan racksteer atau kaki-kaki menyeluruh berkisar 2–5 jam tergantung kondisi mobil dan ketersediaan suku cadang.",
  },
  {
    id: "rekondisi-atau-ganti",
    question:
      "Apakah Bless Auto melayani servis/rekondisi komponen sekaligus ganti sparepart baru?",
    answer:
      "Ya, kami melayani opsi rekondisi presisi (untuk komponen yang memang masih layak secara teknis) maupun penggantian suku cadang baru berkualitas. Rekomendasi akan selalu disesuaikan dengan tingkat keamanan, keawetan, dan anggaran Anda.",
  },
  {
    id: "ketentuan-garansi",
    question: "Bagaimana ketentuan garansi pengerjaan di Bless Auto?",
    // TODO_OWNER: Perbarui rincian masa garansi spesifik (misal 6 bulan / 1 tahun) dan syarat klaim resmi
    answer:
      "Setiap pengerjaan servis dan penggantian komponen kaki-kaki di Bless Auto dilengkapi jaminan garansi sesuai jenis layanan. Syarat, masa berlaku, dan cakupan garansi akan dijelaskan langsung di nota pengerjaan saat serah terima mobil.",
  },
  {
    id: "booking-jadwal",
    question: "Apakah harus booking jadwal dulu sebelum datang ke bengkel?",
    answer:
      "Sangat disarankan untuk booking terlebih dahulu melalui form reservasi atau WhatsApp agar antrean lift dan kesiapan suku cadang mobil Anda dapat diprioritaskan. Namun, Anda tetap dapat datang langsung selama slot pengerjaan hari itu masih tersedia.",
  },
  {
    id: "merek-mobil",
    question: "Merek dan jenis mobil apa saja yang bisa ditangani?",
    answer:
      "Bless Auto menangani berbagai merek mobil Jepang, Korea, hingga Eropa—termasuk Toyota, Honda, Daihatsu, Mitsubishi, Suzuki, Nissan, Mazda, Hyundai, Wuling, KIA, Mercedes-Benz, dan BMW—untuk segmen city car, sedan, MPV, maupun SUV.",
  },
  {
    id: "lokasi-bengkel",
    question:
      "Di mana lokasi persis bengkel Bless Auto dan bagaimana aksesnya?",
    answer:
      "Kami berlokasi di Jl. Mr. Sartono, Mojosongo, Kec. Jebres, Kota Surakarta, Jawa Tengah 57127. Akses mudah dijangkau dari pusat Kota Solo, Karanganyar, Sukoharjo, Boyolali, Sragen, maupun Klaten. Anda dapat langsung membuka petunjuk arah Google Maps dari halaman Kontak.",
  },
];
