export interface ValuePillar {
  iconName: "shield-check" | "cog" | "clock" | "award";
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  serviceSlug: string;
}

export const valuePillars: ValuePillar[] = [
  {
    iconName: "shield-check",
    title: "Teknisi Berpengalaman",
    description: "Ditangani mekanik spesialis undercarriage & sistem kemudi.",
  },
  {
    iconName: "cog",
    title: "Sparepart Berkualitas",
    description: "Komponen pilihan teruji untuk daya tahan jangka panjang.",
  },
  {
    iconName: "clock",
    title: "Proses Cepat & Tepat",
    description: "Diagnosa akurat tanpa tebak-tebakan, estimasi waktu jelas.",
  },
  {
    iconName: "award",
    title: "Bergaransi",
    description: "Jaminan hasil pengerjaan demi ketenangan berkendara Anda.",
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Pengecekan & Test Drive Awal",
    description:
      "Teknisi memeriksa kolong mobil dan komponen suspensi secara menyeluruh bersama Anda.",
  },
  {
    number: "02",
    title: "Diagnosa & Estimasi Transparan",
    description:
      "Anda menerima penjelasan komponen yang rusak beserta rincian biaya sebelum pengerjaan dimulai. Tanpa biaya tersembunyi.",
  },
  {
    number: "03",
    title: "Pengerjaan Presisi & Sparepart Berkualitas",
    description:
      "Perbaikan atau penggantian dilakukan secara teliti menggunakan peralatan tepat dan komponen teruji.",
  },
  {
    number: "04",
    title: "Quality Control & Serah Terima Bergaransi",
    description:
      "Uji jalan akhir untuk memastikan bunyi hilang dan handling kembali stabil, disertai garansi pengerjaan.",
  },
];

export const supportedBrands: string[] = [
  "Toyota",
  "Honda",
  "Daihatsu",
  "Mitsubishi",
  "Suzuki",
  "Nissan",
  "Mazda",
  "Hyundai",
  "Wuling",
  "KIA",
  "Mercedes-Benz",
  "BMW",
];

// TODO_OWNER: Ganti gambar di public/images/gallery/ dengan dokumentasi pengerjaan asli Bless Auto
export const galleryItems: GalleryItem[] = [
  {
    id: "gal-racksteer",
    title: "Perbaikan Racksteer EPS",
    caption: "Inspeksi presisi unit kemudi, bushing, dan kalibrasi torsi.",
    image: "/images/gallery/racksteer-service.jpg",
    alt: "Unit racksteer EPS di meja kerja bengkel modern dengan kunci torsi presisi",
    serviceSlug: "racksteer",
  },
  {
    id: "gal-shock",
    title: "Penggantian Shock Absorber & Per",
    caption: "Pemasangan presisi peredam kejut untuk bantingan lebih stabil.",
    image: "/images/gallery/shock-absorber-service.jpg",
    alt: "Teknisi mengencangkan baut dudukan shock absorber coilover baru pada roda depan mobil",
    serviceSlug: "shock-absorber",
  },
  {
    id: "gal-balljoint",
    title: "Inspeksi Ball Joint & Tie Rod",
    caption: "Penggantian sendi kemudi dan link stabilizer berkualitas.",
    image: "/images/gallery/ball-joint-tie-rod.jpg",
    alt: "Komponen baru ball joint, tie rod end, dan link stabilizer siap dipasang",
    serviceSlug: "ball-joint-tie-rod",
  },
  {
    id: "gal-undercarriage",
    title: "Pengecekan Kolong & Engine Mounting",
    caption: "Pemeriksaan menyeluruh suspensi di atas lift hidrolik.",
    image: "/images/gallery/undercarriage-inspection.jpg",
    alt: "Teknisi memeriksa kaki-kaki bawah mobil dan engine mounting menggunakan lampu inspeksi di bawah lift",
    serviceSlug: "inspeksi-kaki-kaki",
  },
];
