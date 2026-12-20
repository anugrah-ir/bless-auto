export type ServiceCategory =
  | "kemudi"
  | "suspensi"
  | "kaki-kaki"
  | "rem-inspeksi";

export interface ServiceCategoryOption {
  id: "semua" | ServiceCategory;
  label: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  shortName: string;
  shortTagline: string;
  category: ServiceCategory;
  isCoreBannerService: boolean;
  iconName:
    | "compass"
    | "cpu"
    | "wrench"
    | "activity"
    | "git-branch"
    | "sliders"
    | "disc"
    | "shield-alert"
    | "search-check";
  summary: string;
  image: string;
  imageAlt: string;
  symptoms: string[];
  workSteps: string[];
  benefits: string[];
  estimatedDuration: string;
  seoTitle: string;
  seoDescription: string;
}

export const serviceCategories: ServiceCategoryOption[] = [
  { id: "semua", label: "Semua Layanan" },
  { id: "kemudi", label: "Kemudi & Racksteer" },
  { id: "suspensi", label: "Suspensi & Peredam" },
  { id: "kaki-kaki", label: "Kaki-Kaki & Roda" },
  { id: "rem-inspeksi", label: "Rem & Inspeksi" },
];

export const services: ServiceItem[] = [
  {
    slug: "racksteer",
    name: "Racksteer (Rack Steer & EPS)",
    shortName: "Racksteer",
    shortTagline: "Setir lebih stabil, handling lebih presisi.",
    category: "kemudi",
    isCoreBannerService: true,
    iconName: "compass",
    summary:
      "Perbaikan, rekondisi, hingga penggantian komponen rack steer manual, hidrolik, maupun Electric Power Steering (EPS) agar kemudi kembali presisi dan nyaman dikendalikan.",
    image: "/images/services/racksteer.jpg",
    imageAlt:
      "Teknisi mengencangkan sambungan racksteer dan tie rod di bagian kolong mobil menggunakan kunci torsi presisi",
    symptoms: [
      "Bunyi klotok atau ketukan halus di bawah kemudi saat melewati jalan berbatu",
      "Setir terasa berat, tersendat, atau muncul speling saat diputar",
      "Rembesan oli power steering di area boot racksteer",
      "Arah mobil terasa melayang dan sulit lurus pada kecepatan menengah",
    ],
    workSteps: [
      "Pemeriksaan fisik boot, bushing, dan celah gigi racksteer bersama pemilik mobil",
      "Pembongkaran unit untuk membersihkan serta menilai keausan as, seal, dan motor EPS",
      "Rekondisi presisi atau penggantian komponen aus dengan suku cadang teruji",
      "Pemasangan ulang, penyetelan kelurusan setir, dan uji jalan akhir",
    ],
    benefits: [
      "Kemudi kembali ringan, mantap, dan tanpa speling berlebih",
      "Bunyi ganggu dari kolong kemudi teratasi secara tuntas",
      "Kendali mobil lebih stabil saat bermanuver di jalan kota maupun tol",
    ],
    estimatedDuration: "2 – 4 Jam (tergantung tipe kemudi & kondisi unit)",
    seoTitle: "Servis Racksteer & EPS Mobil Surakarta",
    seoDescription:
      "Layanan servis dan rekondisi racksteer EPS & hidrolik mobil di Mojosongo, Jebres, Surakarta. Setir kembali ringan, stabil, presisi, dan bergaransi.",
  },
  {
    slug: "engine-mounting",
    name: "Engine Mounting",
    shortName: "Engine Mounting",
    shortTagline: "Mengurangi getaran, mesin lebih stabil.",
    category: "suspensi",
    isCoreBannerService: true,
    iconName: "cpu",
    summary:
      "Pengecekan dan penggantian dudukan mesin (engine mounting & transmission mounting) untuk meredam getaran mesin agar kabin kembali senyap dan perpindahan tenaga halus.",
    image: "/images/services/engine-mounting.jpg",
    imageAlt:
      "Teknisi memeriksa dan mengencangkan baut engine mounting aluminium di ruang mesin mobil",
    symptoms: [
      "Getaran mesin terasa kuat di setir, dashboard, dan lantai kabin saat idle",
      "Bunyi jedug saat menyalakan mesin atau memindahkan tuas transmisi ke D/R",
      "Posisi mesin terlihat miring atau berayun berlebih ketika digas",
      "Karet mounting tampak retak, pecah, atau oli peredamnya merembes",
    ],
    workSteps: [
      "Inspeksi seluruh titik engine mounting dan transmisi pada kondisi mesin menyala",
      "Identifikasi titik karet yang amblas, sobek, atau kehilangan daya redam",
      "Penggantian menggunakan komponen berkualitas dengan torsi pengencangan standar",
      "Uji getaran idle, akselerasi awal, dan perpindahan gigi",
    ],
    benefits: [
      "Kabin jauh lebih senyap dan bebas getaran berlebih saat berhenti di lampu merah",
      "Melindungi komponen selang, kabel, dan knalpot dari tekanan ayunan mesin",
      "Respons perpindahan transmisi terasa lebih padat dan halus",
    ],
    estimatedDuration: "1 – 2,5 Jam (tergantung jumlah titik & ruang mesin)",
    seoTitle: "Ganti Engine Mounting Mobil Surakarta",
    seoDescription:
      "Solusi getaran mesin masuk kabin dengan pengecekan dan ganti engine mounting mobil di Bless Auto Mojosongo, Surakarta. Pengerjaan cepat & rapi.",
  },
  {
    slug: "kaki-kaki",
    name: "Servis Kaki-Kaki (Undercarriage)",
    shortName: "Kaki-Kaki",
    shortTagline: "Suspensi nyaman, terkendali di segala medan.",
    category: "kaki-kaki",
    isCoreBannerService: true,
    iconName: "wrench",
    summary:
      "Perawatan dan perbaikan menyeluruh sektor bawah mobil meliputi control arm, bushing, ball joint, tie rod, hingga subframe untuk mengembalikan kenyamanan dan keamanan berkendara.",
    image: "/images/services/kaki-kaki.jpg",
    imageAlt:
      "Rangkaian lengkap kaki-kaki depan mobil meliputi control arm, shock absorber, tie rod, stabilizer, dan rem cakram",
    symptoms: [
      "Bunyi gluduk-gluduk dari kolong depan atau belakang di jalan bergelombang",
      "Mobil terasa kurang stabil dan mudah berubah arah saat terkena angin samping",
      "Keausan telapak ban tidak merata di sisi dalam atau luar",
      "Sensasi guncangan terasa keras langsung ke badan mobil",
    ],
    workSteps: [
      "Test drive singkat bersama pelanggan dan inspeksi kolong di atas lift hidrolik",
      "Penyusunan laporan kondisi komponen dengan estimasi biaya transparan",
      "Perbaikan atau penggantian bagian yang aus sesuai persetujuan Anda",
      "Pengecekan ulang seluruh baut torsi dan uji jalan akhir",
    ],
    benefits: [
      "Menyelaraskan seluruh kerja suspensi sehingga bantingan lebih nyaman",
      "Mencegah kerusakan merembet ke ban dan sistem kemudi",
      "Hanya mengganti komponen yang memang perlu ditangani",
    ],
    estimatedDuration: "2 – 5 Jam (menyesuaikan jumlah komponen yang dikerjakan)",
    seoTitle: "Bengkel Servis Kaki-Kaki Mobil Surakarta & Solo",
    seoDescription:
      "Servis kaki-kaki mobil menyeluruh di Jl. Mr. Sartono, Mojosongo, Jebres, Surakarta. Diagnosa transparan, teknisi spesialis, dan bergaransi.",
  },
  {
    slug: "shock-absorber",
    name: "Shock Absorber (Shockbreaker)",
    shortName: "Shock Absorber",
    shortTagline: "Redam getaran, perjalanan lebih nyaman.",
    category: "suspensi",
    isCoreBannerService: true,
    iconName: "activity",
    summary:
      "Pemeriksaan daya redam, penggantian, serta pengecekan support dan stopper shockbreaker depan maupun belakang agar mobil tetap mantap saat melewati polisi tidur dan jalan rusak.",
    image: "/images/services/shock-absorber.jpg",
    imageAlt:
      "Teknisi mengencangkan baut dudukan shock absorber coilover pada suspensi depan mobil",
    symptoms: [
      "Bodi mobil memantul berulang kali setelah melewati polisi tidur",
      "Terlihat rembesan oli basah pada tabung shock absorber",
      "Bagian depan mobil menukik tajam saat pengereman",
      "Ban terasa loncat-loncat atau timbul suara jedug di lubang jalan",
    ],
    workSteps: [
      "Uji pantul bodi dan inspeksi visual kebocoran tabung, boot, serta support atas",
      "Pengukuran kondisi per keong, karet stopper, dan dudukan atas shockbreaker",
      "Pemasangan atau servis shock absorber beserta komponen pendukung yang aus",
      "Pengujian kestabilan redaman melalui test drive di jalan bergelombang",
    ],
    benefits: [
      "Bantingan lebih lembut dan cepat tenang setelah melewati permukaan tidak rata",
      "Daya cengkeram ban ke aspal lebih optimal sehingga jarak pengereman terjaga",
      "Kenyamanan penumpang meningkat untuk perjalanan harian maupun luar kota",
    ],
    estimatedDuration: "1,5 – 3 Jam (per pasang depan atau belakang)",
    seoTitle: "Servis & Ganti Shock Absorber Mobil Surakarta",
    seoDescription:
      "Pengecekan dan penggantian shockbreaker (shock absorber) mobil di Bless Auto Surakarta. Solusi mobil limbung, keras, dan shock bocor.",
  },
  {
    slug: "ball-joint-tie-rod",
    name: "Ball Joint & Tie Rod",
    shortName: "Ball Joint & Tie Rod",
    shortTagline: "Kemudi lebih ringan, lebih responsif.",
    category: "kemudi",
    isCoreBannerService: true,
    iconName: "git-branch",
    summary:
      "Penanganan sendi penopang roda dan sambungan kemudi (ball joint, tie rod end, dan long tie rod) agar sudut roda presisi dan respons setir tetap tajam tanpa bunyi.",
    image: "/images/services/ball-joint-tie-rod.jpg",
    imageAlt:
      "Teknisi menyetel mur pengunci ball joint dan tie rod end pada steering knuckle roda depan mobil",
    symptoms: [
      "Roda terasa memiliki celah goyang saat mobil diangkat dan dicek manual",
      "Bunyi nyaring atau ketukan ketika setir dibelokkan penuh",
      "Ban aus miring di salah satu sisi secara tidak wajar",
      "Setir terasa oblak dan terlambat merespons perintah belok",
    ],
    workSteps: [
      "Pemeriksaan kerenggangan setiap ball joint, tie rod end, dan long tie rod",
      "Pembongkaran komponen aus serta pemeriksaan karet pelindung debu (boot)",
      "Pemasangan unit baru atau rekondisi presisi dengan penguncian sesuai spesifikasi",
      "Penyetelan ulang sudut kemudi awal dan uji jalan lurus",
    ],
    benefits: [
      "Menjaga traksi ban dan mencegah keausan ban prematur",
      "Membuat setir kembali ringan, tajam, dan akurat saat bermanuver",
      "Meningkatkan faktor keselamatan agar roda tetap terkunci kokoh di porosnya",
    ],
    estimatedDuration: "1 – 2,5 Jam (tergantung jumlah titik yang diganti)",
    seoTitle: "Servis Ball Joint & Tie Rod Mobil Surakarta",
    seoDescription:
      "Ganti dan perbaikan ball joint, tie rod, serta long tie rod mobil di Mojosongo, Surakarta. Kemudi responsif, bebas bunyi, dan ban lebih awet.",
  },
  {
    slug: "stabilizer-bushing",
    name: "Stabilizer & Bushing",
    shortName: "Stabilizer & Bushing",
    shortTagline: "Kestabilan tikungan maksimal, bebas bunyi.",
    category: "suspensi",
    isCoreBannerService: true,
    iconName: "sliders",
    summary:
      "Perbaikan dan penggantian link stabilizer, karet stabilizer, serta bushing lower arm untuk meredam kemiringan bodi (body roll) saat menikung dan menghilangkan bunyi klotok-klotok.",
    image: "/images/services/stabilizer-bushing.jpg",
    imageAlt:
      "Komponen link stabilizer baru, karet bushing arm, dan bracket stabilizer di meja kerja bengkel",
    symptoms: [
      "Mobil terasa miring atau limbung berlebihan saat melewati tikungan",
      "Muncul bunyi klotok-klotok atau decit karet di jalanan keriting",
      "Terasa guncangan ke samping saat berpindah lajur di kecepatan tinggi",
      "Visual karet bushing arm atau stabilizer terlihat retak, getas, atau robek",
    ],
    workSteps: [
      "Pemeriksaan menyeluruh link stabilizer, karet mounting sway bar, dan bushing arm",
      "Pengecekan kondisi sayap arm agar dudukan bushing baru benar-benar rapat",
      "Pengepresan dan penggantian bushing maupun link stabilizer secara presisi",
      "Test drive di jalur tikungan dan jalan bergelombang untuk memastikan bunyi hilang",
    ],
    benefits: [
      "Mengurangi body roll sehingga mobil lebih mantap saat bermanuver dan menikung",
      "Menghilangkan bunyi decit dan klotok-klotok dari area suspensi bawah",
      "Memperpanjang usia kerja komponen arm dan shock absorber",
    ],
    estimatedDuration: "1 – 2,5 Jam (tergantung jumlah titik bushing & link)",
    seoTitle: "Ganti Link Stabilizer & Bushing Arm Surakarta",
    seoDescription:
      "Spesialis penggantian link stabilizer, karet sway bar, dan bushing arm di Bless Auto Surakarta. Redam limbung tikungan dan hilangkan bunyi klotok.",
  },
  {
    slug: "bearing-roda",
    name: "Bearing Roda",
    shortName: "Bearing Roda",
    shortTagline: "Putaran halus, bebas dengung, lebih awet.",
    category: "kaki-kaki",
    isCoreBannerService: true,
    iconName: "disc",
    summary:
      "Diagnosa dan penggantian bearing roda depan maupun belakang (termasuk tipe hub assembly & sensor ABS) untuk menghilangkan suara dengung dan memastikan putaran roda lancar.",
    image: "/images/services/bearing-roda.jpg",
    imageAlt:
      "Unit bearing roda hub assembly presisi di meja kerja stainless steel bersama jangka sorong digital",
    symptoms: [
      "Suara dengung atau gemuruh dari roda yang makin keras saat kecepatan naik",
      "Roda terasa oblak ketika digoyangkan secara vertikal saat didongkrak",
      "Muncul getaran halus yang terasa dari lantai kabin atau pedal",
      "Area tengah velg atau tromol terasa jauh lebih panas setelah perjalanan",
    ],
    workSteps: [
      "Pengujian putar roda satu per satu untuk membedakan suara bearing dari ban",
      "Pelepasan kaliper, piringan rem, dan hub roda secara hati-hati menjaga sensor ABS",
      "Penggantian bearing menggunakan press hidrolik agar duduk presisi tanpa merusak rumah",
      "Pemasangan kembali dan uji jalan bebas dengung",
    ],
    benefits: [
      "Putaran roda jauh lebih halus dan kabin kembali tenang tanpa dengung",
      "Mengurangi hambatan putar roda sehingga efisiensi laju kendaraan terjaga",
      "Mencegah kerusakan lanjutan pada as roda dan sistem sensor ABS",
    ],
    estimatedDuration: "1 – 2 Jam per roda",
    seoTitle: "Ganti Bearing Roda Mobil Surakarta",
    seoDescription:
      "Atasi suara dengung roda dengan layanan ganti bearing roda depan dan belakang di Bless Auto Mojosongo, Jebres, Surakarta. Presisi & bergaransi.",
  },
  {
    slug: "sistem-rem-disc-brake",
    name: "Sistem Rem & Bubut Disc Brake",
    shortName: "Rem & Disc Brake",
    shortTagline: "Pengereman maksimal, halus, dan lebih aman.",
    category: "rem-inspeksi",
    isCoreBannerService: false,
    iconName: "shield-alert",
    summary:
      "Perawatan kampas rem, pelumasan pin kaliper, hingga perataan permukaan piringan (bubut disc brake) agar pengereman kembali pakem, senyap, dan bebas getar di setir.",
    image: "/images/services/sistem-rem-disc-brake.jpg",
    imageAlt:
      "Teknisi mengukur ketebalan piringan disc brake mobil yang baru dibubut menggunakan mikrometer presisi",
    symptoms: [
      "Setir dan pedal rem bergetar saat melakukan pengereman di kecepatan sedang–tinggi",
      "Muncul suara decit nyaring atau gesekan logam ketika pedal rem diinjak",
      "Permukaan piringan disc brake bergelombang, beralur, atau berkarat tebal",
      "Pedal rem terasa lebih dalam atau jarak berhenti mobil bertambah panjang",
    ],
    workSteps: [
      "Pengukuran ketebalan kampas rem dan keolengan (run-out) permukaan disc brake",
      "Pembersihan debu rem, perawatan kaliper, dan pelumasan slide pin",
      "Bubut presisi disc brake (bila masih di atas batas ketebalan aman) atau ganti baru",
      "Uji pengereman bertahap untuk memastikan respons halus dan seimbang kanan–kiri",
    ],
    benefits: [
      "Pengereman kembali pakem, stabil, dan tanpa getaran pada roda kemudi",
      "Memperpanjang masa pakai kampas rem karena kontak permukaan rata sempurna",
      "Memberikan rasa aman ekstra saat berkendara di jalur padat maupun menurun",
    ],
    estimatedDuration: "1 – 2 Jam per poros roda",
    seoTitle: "Servis Rem & Bubut Disc Brake Surakarta",
    seoDescription:
      "Perawatan sistem rem, ganti kampas, dan bubut disc brake mobil di Bless Auto Surakarta. Solusi setir bergetar saat direm, pengereman halus & aman.",
  },
  {
    slug: "inspeksi-kaki-kaki",
    name: "Inspeksi & Pengecekan Kaki-Kaki",
    shortName: "Inspeksi Kaki-Kaki",
    shortTagline: "Diagnosa menyeluruh sebelum tindakan perbaikan.",
    category: "rem-inspeksi",
    isCoreBannerService: false,
    iconName: "search-check",
    summary:
      "Pengecekan lengkap seluruh titik kaki-kaki, kemudi, suspensi, dan pengereman bersama mekanik untuk membantu Anda mengambil keputusan perawatan secara tepat dan transparan.",
    image: "/images/services/inspeksi-kaki-kaki.jpg",
    imageAlt:
      "Teknisi melakukan inspeksi menyeluruh kolong dan kaki-kaki mobil di bawah lift hidrolik dengan lampu kerja LED",
    symptoms: [
      "Mulai muncul bunyi samar yang belum diketahui sumber pastinya",
      "Persiapan perjalanan jauh mudik atau liburan bersama keluarga",
      "Rencana pembelian mobil bekas dan butuh kepastian kondisi kolong",
      "Jadwal perawatan berkala agar keausan dini segera terdeteksi",
    ],
    workSteps: [
      "Sesi tanya jawab singkat mengenai keluhan dan riwayat penggunaan mobil",
      "Test drive awal untuk memverifikasi bunyi, getaran, dan arah kemudi",
      "Inspeksi visual & fisik komponen di atas lift hidrolik secara menyeluruh",
      "Penjelasan temuan prioritas (wajib segera vs. pantau) beserta estimasi biaya",
    ],
    benefits: [
      "Mengetahui kondisi riil kaki-kaki tanpa tebak-tebakan atau ganti komponen asal",
      "Membantu mengatur prioritas perbaikan sesuai anggaran dan kebutuhan",
      "Memberi ketenangan pikiran sebelum menempuh perjalanan jarak jauh",
    ],
    estimatedDuration: "30 – 45 Menit",
    seoTitle: "Cek & Inspeksi Kaki-Kaki Mobil Surakarta",
    seoDescription:
      "Layanan inspeksi dan diagnosa kaki-kaki mobil menyeluruh di Mojosongo, Jebres, Surakarta. Hasil jelas, transparan, dan tanpa paksaan perbaikan.",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((item) => item.slug === slug);
}

export function getRelatedServices(
  currentSlug: string,
  limit = 3
): ServiceItem[] {
  const current = getServiceBySlug(currentSlug);
  const others = services.filter((item) => item.slug !== currentSlug);

  if (!current) {
    return others.slice(0, limit);
  }

  const sameCategory = others.filter(
    (item) => item.category === current.category
  );
  const differentCategory = others.filter(
    (item) => item.category !== current.category
  );

  return [...sameCategory, ...differentCategory].slice(0, limit);
}
