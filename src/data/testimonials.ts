export interface TestimonialItem {
  id: string;
  name: string;
  carModel: string;
  serviceTag: string;
  rating: number;
  quote: string;
}

// TODO_OWNER: Ganti seluruh ulasan placeholder di bawah dengan testimoni asli pelanggan Bless Auto dari Google Maps
export const testimonials: TestimonialItem[] = [
  {
    id: "testi-1",
    name: "Budi S.",
    carModel: "Toyota Innova",
    serviceTag: "Servis Kaki-Kaki",
    rating: 5,
    quote:
      "Awalnya sering muncul bunyi gluduk setiap lewat jalan paving di Mojosongo. Setelah dicek bersama teknisi Bless Auto, komponen yang aus dijelaskan satu per satu beserta estimasinya. Sekarang bantingan kembali senyap dan nyaman.",
  },
  {
    id: "testi-2",
    name: "Rina W.",
    carModel: "Honda HR-V",
    serviceTag: "Racksteer & Tie Rod",
    rating: 5,
    quote:
      "Setir mobil sebelumnya terasa bergetar dan sedikit ada speling. Pengerjaan di sini rapi, komunikasi lewat WhatsApp juga responsif, dan setelah test drive kemudi terasa jauh lebih ringan dan mantap.",
  },
  {
    id: "testi-3",
    name: "Hendra P.",
    carModel: "Mitsubishi Xpander",
    serviceTag: "Shock Absorber & Bushing",
    rating: 5,
    quote:
      "Pengerjaan cepat dan tepat sesuai jadwal booking. Mobil yang tadinya limbung saat menikung sekarang terasa stabil lagi untuk perjalanan luar kota. Sangat terbantu karena tidak ada biaya tersembunyi.",
  },
];
