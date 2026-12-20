export interface SymptomItem {
  id: string;
  shortLabel: string;
  title: string;
  description: string;
  likelyCauses: string[];
  serviceSlugs: string[];
}

export const symptoms: SymptomItem[] = [
  {
    id: "bunyi-gluduk",
    shortLabel: "Bunyi Gluduk-Gluduk",
    title: 'Bunyi "Gluduk-Gluduk" di Jalan Rusak',
    description:
      "Suara ketukan atau bunyi tumpul dari kolong depan maupun belakang yang paling terasa saat melewati polisi tidur, jalan paving, atau jalan berlubang.",
    likelyCauses: [
      "Ball joint oblak atau kehilangan kelenturan pelindung debu",
      "Bushing arm retak, getas, atau pecah akibat usia pakai",
      "Link stabilizer aus sehingga menimbulkan jarak main berlebih",
      "Shock absorber melemah atau support atas mulai rusak",
    ],
    serviceSlugs: ["kaki-kaki", "ball-joint-tie-rod", "stabilizer-bushing"],
  },
  {
    id: "setir-bergetar",
    shortLabel: "Setir Bergetar / Berat",
    title: "Setir Bergetar, Berat, atau Speling",
    description:
      "Lingkar kemudi terasa memiliki jeda kosong (speling), berat ketika bermanuver pelan, atau bergetar saat melewati kecepatan menengah hingga tinggi.",
    likelyCauses: [
      "Gigi atau bushing di dalam unit racksteer/EPS mulai aus",
      "Tie rod end atau long tie rod longgar sehingga sudut roda bergeser",
      "Bushing rack kemudi getas sehingga timbul getaran ke setir",
    ],
    serviceSlugs: ["racksteer", "ball-joint-tie-rod"],
  },
  {
    id: "mobil-limbung",
    shortLabel: "Mobil Limbung",
    title: "Mobil Terasa Limbung & Melayang",
    description:
      "Bodi kendaraan terasa miring berlebihan saat menikung, memantul berulang setelah polisi tidur, atau kurang tenang ketika terkena angin samping.",
    likelyCauses: [
      "Shock absorber bocor atau tekanan daya redamnya menurun drastis",
      "Per keong mulai melemah dan tidak menopang bodi seimbang",
      "Karet stabilizer mengeras atau link stabilizer sudah patah",
    ],
    serviceSlugs: ["shock-absorber", "stabilizer-bushing"],
  },
  {
    id: "getaran-mesin",
    shortLabel: "Getaran Mesin",
    title: "Getaran Mesin Terasa hingga Kabin",
    description:
      "Getaran kuat terasa di setir, dashboard, maupun jok terutama saat mobil berhenti dalam posisi idle atau ketika perpindahan gigi ke D dan R.",
    likelyCauses: [
      "Karet engine mounting retak, sobek, atau amblas",
      "Engine mounting tipe hidrolik kehilangan cairan peredam",
      "Dudukan transmisi aus sehingga hentakan mesin diteruskan ke sasis",
    ],
    serviceSlugs: ["engine-mounting"],
  },
  {
    id: "suara-dengung",
    shortLabel: "Suara Dengung Roda",
    title: "Suara Dengung dari Arah Roda",
    description:
      "Muncul dengung atau gemuruh konsisten dari area roda yang volumenya meningkat seiring bertambahnya kecepatan kendaraan.",
    likelyCauses: [
      "Bearing roda aus, kering pelumas, atau kemasukan air",
      "Hub assembly mulai oblak sehingga putaran roda tidak mulus",
    ],
    serviceSlugs: ["bearing-roda"],
  },
  {
    id: "ban-aus-tidak-rata",
    shortLabel: "Ban Aus Tidak Rata",
    title: "Ban Aus Tidak Rata & Menarik ke Satu Sisi",
    description:
      "Telapak ban habis lebih cepat di sisi dalam atau luar, serta setir cenderung mengarah ke kiri atau kanan meski berjalan di jalan lurus.",
    likelyCauses: [
      "Sudut tie rod atau ball joint berubah akibat keausan komponen",
      "Setelan kaki-kaki bergeser dan memerlukan inspeksi menyeluruh",
      "Piringan rem tidak rata atau kaliper sedikit seret saat pengereman",
    ],
    serviceSlugs: ["ball-joint-tie-rod", "kaki-kaki", "sistem-rem-disc-brake"],
  },
];
