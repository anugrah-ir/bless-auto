# IMPLEMENTATION PLAN — Website Bless Auto (Bengkel Spesialis Kaki-Kaki Mobil Surakarta)

> **Target Pembaca:** AI Coding Agent yang akan mengeksekusi pembangunan website dari awal (*greenfield*) hingga siap produksi (*production-ready*).
> **Status Repository Saat Ini:** Repository kosong (belum ada commit, belum ada `package.json`), hanya berisi 6 file gambar `.jpeg` (variasi logo dan 1 banner referensi tema) di root direktori.

---

## Daftar Isi

1. [Konteks Bisnis, Tujuan & Batasan Wajib](#1-konteks-bisnis-tujuan--batasan-wajib)
2. [Audit Aset Eksisting & Rencana Pengolahan Media](#2-audit-aset-eksisting--rencana-pengolahan-media)
3. [Keputusan Tech Stack & Standar Engineering](#3-keputusan-tech-stack--standar-engineering)
4. [Spesifikasi Design System (Modern Minimalis)](#4-spesifikasi-design-system-modern-minimalis)
5. [Arsitektur Informasi, Sitemap & Blueprint Konten Lengkap](#5-arsitektur-informasi-sitemap--blueprint-konten-lengkap)
6. [Skema Data & Integrasi WhatsApp Booking](#6-skema-data--integrasi-whatsapp-booking)
7. [SEO Lokal Surakarta, Schema JSON-LD, Performa & Aksesibilitas](#7-seo-lokal-surakarta-schema-json-ld-performa--aksesibilitas)
8. [Tahapan Eksekusi Step-by-Step (Fase 0 – Fase 7)](#8-tahapan-eksekusi-step-by-step-fase-0--fase-7)
9. [Daftar Verifikasi QA & Acceptance Criteria](#9-daftar-verifikasi-qa--acceptance-criteria)
10. [Checklist Handoff Pemilik Bisnis (`TODO_OWNER`)](#10-checklist-handoff-pemilik-bisnis-todo_owner)

---

## 1. Konteks Bisnis, Tujuan & Batasan Wajib

### 1.1 Profil Bisnis
- **Nama Bengkel:** Bless Auto — Bengkel Spesialis Kaki-Kaki Mobil
- **Alamat Resmi (Gunakan Persis Seperti Ini):**
  `Jl. Mr. Sartono, Mojosongo, Kec. Jebres, Kota Surakarta, Jawa Tengah 57127`
- **Tagline Brand (dari Banner Referensi):**
  - Utama: `"Kaki-Kaki Sehat, Perjalanan Lebih Aman"`
  - Sekunder: `"Mobil Sehat, Aktivitas Lancar!"`
- **4 Pilar Keunggulan Brand (dari Banner Referensi):**
  1. `Teknisi Berpengalaman`
  2. `Sparepart Berkualitas`
  3. `Proses Cepat & Tepat`
  4. `Bergaransi`

### 1.2 Tujuan Website
1. Membangun kredibilitas instan bagi pemilik mobil di Surakarta & Solo Raya yang mencari solusi masalah kaki-kaki, kemudi, dan suspensi.
2. Mengedukasi pengunjung tentang gejala kerusakan kaki-kaki (*bunyi gluduk-gluduk*, *setir bergetar*, *limbung*, dll.) dan menghubungkannya secara langsung ke layanan Bless Auto yang relevan.
3. Memaksimalkan konversi **konsultasi & booking jadwal servis melalui WhatsApp** dengan gesekan seminimal mungkin (*low friction*, *mobile-first*).
4. Meraih visibilitas pencarian lokal (Google Search & Google Maps) untuk kata kunci seperti *"bengkel kaki-kaki mobil Solo"*, *"servis racksteer Surakarta"*, *"bengkel suspensi Mojosongo Jebres"*.

### 1.3 Batasan Wajib (*Non-Negotiable Constraints*)
- **Palet Warna Kunci:**
  - Primary: `#063B73` (Biru Navy)
  - Secondary: `#F58220` (Oranye)
  - Background: `#FFFFFF` (Putih dominan)
- **Estetika Wajib — Modern Minimalis:**
  - Ambil DNA visual dari banner referensi `WhatsApp Image 2026-12-19 at 08.08.12.jpeg` (warna biru-oranye-putih, aksen garis/potongan diagonal halus, ikon berlatar oranye, tipografi tegas & bersih, fotografi komponen mekanis berkelas).
  - **JANGAN** meniru tata letak banner cetak secara mentah (jangan penuh, jangan bertumpuk, jangan terlalu banyak gradien/shadow berat). Terjemahkan menjadi antarmuka web modern minimalis dengan *whitespace* luas, tipografi terstruktur, dan hierarki visual tajam.
- **Aturan Referensi Konten (`https://www.jantrakakikaki.com`):**
  - Gunakan hanya sebagai inspirasi kelengkapan informasi industri bengkel kaki-kaki (daftar layanan, edukasi gejala kerusakan, alur pengecekan gratis, keunggulan garansi, FAQ, booking online).
  - **DILARANG** menyalin teks/kalimat mentah, mengklaim pengalaman "20+ tahun" atau "puluhan cabang" milik Jantrakakikaki, atau memakai nama produk/aplikasi mereka (seperti "Jantra Royale"). Seluruh copywriting harus 100% original dan jujur untuk **Bless Auto Surakarta**.
- **Satu Sumber Kebenaran (*Single Source of Truth*):**
  - Seluruh data yang berpotensi berubah oleh pemilik bengkel (nomor WhatsApp, jam buka, link Instagram/TikTok, link Google Maps spesifik, durasi garansi spesifik, testimoni riil) **wajib** disimpan di `src/data/site-config.ts` dengan komentar `// TODO_OWNER:` yang jelas.

---

## 2. Audit Aset Eksisting & Rencana Pengolahan Media

### 2.1 Inventaris File di Root Saat Ini
Seluruh file berikut sudah ada di root repository. AI Agent harus **mempertahankan aset ini** dengan merapikannya ke struktur folder yang bersih (gunakan `git mv` atau salin rapi ke `public/images/brand/` dan `docs/references/`):

| # | Nama File Asli di Root | Dimensi | Karakteristik Visual | Target Path Baru | Cara Penggunaan di Website |
| :-: | :--- | :---: | :--- | :--- | :--- |
| 1 | `WhatsApp Image 2026-12-19 at 08.06.55 (1).jpeg` | `1600×532` | Logo horizontal biru + wordmark *"Bless Auto"*, latar putih + watermark sudut sangat tipis | `public/images/brand/logo-horizontal-light.png` *(trim & hapus latar putih menjadi transparan; simpan file asli di `docs/references/`)* | **Logo Utama Navbar/Header** di atas latar `#FFFFFF`. Tinggi tampil: `36px–44px` (`h-9 md:h-11 w-auto`). |
| 2 | `WhatsApp Image 2026-12-19 at 08.06.55 (2).jpeg` | `1600×532` | Logo horizontal putih + wordmark *"Bless Auto"* putih di atas latar `#063B73` | `public/images/brand/logo-horizontal-dark.png` *(bisa dipakai langsung di atas `#063B73` atau diekstrak menjadi putih transparan)* | **Logo Utama Footer** (`bg-[#063B73]`) dan banner gelap. |
| 3 | `WhatsApp Image 2026-12-19 at 08.06.55 (3).jpeg` | `961×895` | Logomark "B" putih di atas latar biru `#063B73` | `public/images/brand/logo-icon-dark.png` + generate `src/app/icon.png` (512×512) & `src/app/apple-icon.png` (180×180) | **Favicon**, App Icon, PWA icon, avatar kartu kontak. |
| 4 | `WhatsApp Image 2026-12-19 at 08.06.55.jpeg` | `961×895` | Logomark "B" gradasi biru di atas latar putih | `public/images/brand/logo-icon-blue.png` *(ekstrak latar transparan)* | Watermark halus (opacity 3–5%) pada latar putih atau ikon ringkas di mobile drawer. |
| 5 | `WhatsApp Image 2026-12-19 at 08.07.14.jpeg` | `468×438` | Logo vertikal/stacked dengan teks *"Bengkel Specialis Kaki-kaki Mobil"* di atas latar abu-abu muda | `docs/references/logo-stacked-original.jpeg` | **Arsip referensi saja.** *Perhatian:* Terdapat typo `"Specialis"` (seharusnya `"Spesialis"`) dan resolusi rendah (`468×438`) dengan latar abu-abu. Jangan tampilkan mentah di header/footer; gunakan logo horizontal + teks HTML `"Bengkel Spesialis Kaki-Kaki Mobil"`. |
| 6 | `WhatsApp Image 2026-12-19 at 08.08.12.jpeg` | `1600×800` | Banner desain referensi (palet, potongan diagonal, 7 layanan, 4 pilar, 2 tagline) | `docs/references/design-reference-banner.jpeg` | **Referensi desain & konten saja.** Jangan digunakan sebagai hero image mentah karena mengandung teks terbakar (*baked-in text*). |

### 2.2 Catatan Koreksi Teknis dari Banner Referensi (`08.08.12.jpeg`)
AI Agent perlu memperhatikan detail berikut yang ditemukan pada banner referensi:
1. Pada kartu ke-6 di banner (`STABILIZER & BUSHING`), foto yang ditampilkan sebenarnya adalah *disc brake & kampas rem* dengan subtitle *"Pengereman maksimal, lebih aman"*.
2. **Solusi di Website Bless Auto:** Perbaiki inkonsistensi otomotif tersebut agar website terlihat 100% profesional di mata pemilik mobil maupun mekanik:
   - **Stabilizer & Bushing** → Gunakan deskripsi akurat tentang kestabilan saat menikung, meredam guncangan lateral, dan menghilangkan bunyi *klotok-klotok*.
   - Tambahkan **Sistem Rem & Bubut Disc Brake** sebagai layanan pendukung ke-8 yang memang berfokus pada *"Pengereman maksimal, bebas getar, lebih aman"*.

### 2.3 Panduan Pengolahan Logo Menjadi Transparan (Fase 0)
Karena semua logo saat ini berformat `.jpeg` (tidak memiliki alpha channel):
- Gunakan script Node.js (`sharp`) atau Python (`Pillow`) saat Fase 0 untuk:
  1. Memangkas (*crop*) area logo `logo-horizontal-light` dan menghapus piksel putih/hampir-putih (`R>238, G>238, B>238`) serta watermark sudut yang sangat pudar agar logo menyatu bersih di atas header putih/transparan (`backdrop-blur`).
  2. Menghasilkan versi PNG transparan untuk `logo-horizontal-dark.png` (ekstrak piksel putih dari `08.06.55 (2).jpeg`) sehingga bisa ditaruh di atas warna `#063B73` maupun `#042952` tanpa perbedaan warna kotak latar.
  3. Menghasilkan `src/app/icon.png` (`512×512`, *square crop* terpusat dari `08.06.55 (3).jpeg` dengan padding seimbang `#063B73`) untuk favicon otomatis Next.js.
  4. Jika hasil otomatis kurang tajam pada tepi logo, fallback yang aman adalah menggunakan `mix-blend-multiply` untuk logo di atas latar `#FFFFFF` murni (`bg-white`) dan menaruh `logo-horizontal-dark` di atas permukaan berlatar tepat `#063B73`.

### 2.4 Strategi Gambar Non-Logo (Hero, Layanan, Galeri)
Karena foto bengkel asli belum tersedia di repository:
- **Hero Visual:** Buat visual hero berkualitas tinggi (menggunakan foto otomotif suspensi/coilover/bengkel profesional berlisensi bebas royalti seperti Unsplash/Pexels yang diunduh lokal ke `public/images/hero/`, ATAU ilustrasi/render bersih bergaya dark-navy `#063B73` + aksen `#F58220` jika AI Agent memiliki tool pembuat gambar). **Hindari URL eksternal mentah yang rawan mati (`broken image`)** — simpan aset lokal di `public/images/`.
- **Kartu Layanan:** Untuk gaya **modern minimalis**, setiap kartu layanan menggunakan kombinasi:
  - Ikon vektor kustom/Lucide yang bersih di dalam *icon container* beraksen oranye/biru, **dan/atau**
  - Foto/ilustrasi komponen otomotif konsisten (rasio `16:10` atau `4:3`, *object-cover* dengan overlay halus) pada halaman detail layanan (`/layanan/[slug]`).
- **Galeri Bengkel:** Sediakan komponen galeri dengan 4–6 slot terstruktur (`Before/After Inspeksi`, `Pengerjaan Racksteer`, `Penggantian Shock Absorber`, `Pengecekan Kolong & Suspensi`) yang mudah diganti pemilik bengkel cukup dengan menimpa file di `public/images/gallery/`.

---

## 3. Keputusan Tech Stack & Standar Engineering

### 3.1 Stack Final (Tanpa Ambiguitas)
- **Runtime:** Node.js `>= 20.x`
- **Framework:** `next` (v15+, App Router, React 19)
- **Bahasa:** `typescript` (`strict: true`)
- **Styling:** `tailwindcss` (v4 dengan `@theme` di `src/app/globals.css`)
- **Ikon:** `lucide-react`
- **Animasi:** `framer-motion` (impor ringan, wajib bungkus atau hormati `useReducedMotion`)
- **Utilities:** `clsx`, `tailwind-merge`
- **Font:** `Plus_Jakarta_Sans` (weight `500, 600, 700, 800`, variable `--font-jakarta`) dan `Inter` (weight `400, 500, 600`, variable `--font-inter`) via `next/font/google`

### 3.2 Standar Kode
- Gunakan **Server Components** secara default. Tambahkan `"use client"` hanya pada komponen yang membutuhkan interaktivitas (Mobile Drawer, Symptom Checker, Accordion FAQ, Form Booking, animasi *viewport reveal*).
- Semua gambar menggunakan komponen `next/image` dengan properti `alt` deskriptif berbahasa Indonesia (untuk SEO & aksesibilitas).
- Semua tautan internal menggunakan `next/link`.
- Tidak boleh ada error/warning pada `npx tsc --noEmit` dan `npm run lint`.
- Seluruh komponen UI bersifat *reusable*, modular, dan tidak melebihi ~250 baris per file.

---

## 4. Spesifikasi Design System (Modern Minimalis)

### 4.1 Proporsi Warna (Aturan 70 / 20 / 10)
- **70% Putih & Netral Terang (`#FFFFFF`, `#F8FAFC`):** Kanvas utama, kartu, ruang kosong antar elemen. Memberi kesan bersih, higienis, dan profesional (berbeda dari stereotip bengkel yang kotor/gelap).
- **20% Biru Navy (`#063B73` & `#042952`):** Struktur otoritas — heading utama, trust bar, promo banner, footer, tombol sekunder/outline.
- **10% Oranye (`#F58220` & `#DC6E10`):** Fokus tindakan — tombol CTA utama (*Booking / Konsultasi WhatsApp*), garis aksen pendek (`h-1 w-12 bg-brand-orange`), badge ikon, angka langkah (*step indicator*), dan highlight satu-dua kata penting di headline.

### 4.2 Design Tokens (`src/app/globals.css`)

```css
@import "tailwindcss";

@theme inline {
  /* Brand Colors */
  --color-brand-blue: #063B73;
  --color-brand-blue-dark: #042952;
  --color-brand-blue-light: #0B529E;
  --color-brand-blue-tint: #EBF3FB;

  --color-brand-orange: #F58220;
  --color-brand-orange-dark: #DC6E10;
  --color-brand-orange-tint: #FFF4EB;

  /* Neutrals */
  --color-surface-white: #FFFFFF;
  --color-surface-muted: #F8FAFC;
  --color-surface-subtle: #F1F5F9;
  --color-border-subtle: #E2E8F0;
  --color-text-primary: #0F172A;
  --color-text-secondary: #475569;
  --color-text-muted: #64748B;

  /* Typography */
  --font-display: var(--font-jakarta), ui-sans-serif, system-ui, sans-serif;
  --font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;

  /* Radius */
  --radius-card: 1rem;       /* 16px */
  --radius-button: 0.75rem;  /* 12px */
  --radius-badge: 9999px;    /* pill */
}
```

### 4.3 Skala Tipografi & Hierarki
- **Hero H1:** `font-display font-extrabold tracking-tight text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.1]` (kata kunci tertentu diberi warna `text-brand-orange` seperti di banner: *"Kaki-Kaki Sehat, Perjalanan Lebih **Aman**"*).
- **Section H2:** `font-display font-bold tracking-tight text-2xl sm:text-3xl lg:text-4xl text-brand-blue leading-[1.2]`.
- **Card H3:** `font-display font-bold text-lg sm:text-xl text-text-primary`.
- **Section Eyebrow (Label Atas):** `inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-orange` disertai garis horizontal mini `w-6 h-0.5 bg-brand-orange` (terinspirasi langsung dari garis aksen oranye pada header *"LAYANAN SERVICE KAMI"* di banner referensi!).
- **Body Text:** `font-sans text-base leading-relaxed text-text-secondary`.

### 4.4 Menerjemahkan Motif Banner ke Gaya Modern Minimalis
| Elemen pada Banner Referensi (`08.08.12.jpeg`) | Terjemahan Modern Minimalis di Website |
| :--- | :--- |
| Potongan bidang diagonal biru-oranye tajam | Gunakan secara **sangat terkendali** hanya di 2 titik: (1) aksen dekoratif diagonal halus di sudut kanan blok Hero visual, dan (2) pemisah diagonal halus (*subtle clip-path* `3deg–5deg` atau strip aksen oranye miring) pada Promo Banner penutup. |
| Garis oranye di kiri & kanan teks *"LAYANAN SERVICE KAMI"* | Gunakan sebagai **Section Eyebrow Accent Bar** (`w-8 h-[3px] rounded-full bg-brand-orange`) di atas setiap judul section. |
| Kartu layanan berlatar biru dengan garis aksen oranye & ikon lingkaran oranye | Di web modern minimalis, buat **kartu putih bersih (`bg-white border border-slate-200 rounded-2xl`)** dengan ikon berlatar `#FFF4EB` + warna `#F58220` (berubah ke `bg-brand-orange text-white` saat hover), aksen garis bawah/kiri tipis `border-b-2 hover:border-brand-orange`, dan transisi elevasi sangat halus (`hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-blue/5`). |
| Strip bawah biru dengan 4 pilar + blok oranye *"Mobil Sehat, Aktivitas Lancar!"* | Diubah menjadi **Trust Bar** (`bg-brand-blue text-white`) tepat di bawah Hero dengan 4 kolom ikon putih bersih dan border pemisah `divide-white/15`, serta **CTA Banner** di bagian bawah halaman yang menggabungkan biru `#063B73` + aksen `#F58220`. |

### 4.5 Layout, Spacing & Responsivitas
- **Container Max Width:** `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- **Vertical Section Rhythm:** `py-16 sm:py-20 lg:py-24` (ruang bernapas konsisten dan lega).
- **Grid Breakpoints:**
  - Mobile (`375px–639px`): 1 kolom, tombol CTA full-width atau *stacked*, padding aman di bawah agar tidak tertimpa Floating WhatsApp button.
  - Tablet (`640px–1023px`): 2 kolom untuk layanan & testimoni.
  - Desktop (`1024px–1440px+`): 3 kolom (atau 4 kolom pada trust bar & process steps), navbar horizontal penuh.
- **Kontras Aksesibilitas (WCAG AA):**
  - `#063B73` di atas `#FFFFFF` → Rasio **11.4:1 (AAA)**
  - `#FFFFFF` di atas `#063B73` → Rasio **11.4:1 (AAA)**
  - `#F58220` sebagai tombol CTA dengan teks `#FFFFFF` → Gunakan `font-semibold` / `font-bold` ukuran `>= 15px`, atau gunakan `#DC6E10` saat hover. Untuk teks kecil di atas putih, gunakan `#C25E0A` atau `#D96B0F` jika ukuran `< 14px` agar kontras selalu tajam dan nyaman dibaca.

---

## 5. Arsitektur Informasi, Sitemap & Blueprint Konten Lengkap

### 5.1 Peta Rute (*Sitemap*)
| Rute | Judul Halaman | Fungsi Utama |
| :--- | :--- | :--- |
| `/` | Beranda — Bless Auto | Landing page lengkap, alur edukasi → kepercayaan → booking |
| `/layanan` | Layanan Servis Kaki-Kaki | Katalog lengkap semua layanan + Symptom Checker interaktif |
| `/layanan/[slug]` | Detail Layanan (9 halaman statis via `generateStaticParams`) | Penjelasan mendalam gejala, tindakan, manfaat, FAQ spesifik & tombol booking layanan tersebut |
| `/tentang-kami` | Tentang Bless Auto | Profil bengkel Surakarta, 4 pilar keunggulan, alur kerja transparan, fasilitas |
| `/kontak` | Booking & Lokasi Bengkel | Form reservasi WhatsApp, Google Maps interaktif, alamat lengkap, jam buka |

### 5.2 Struktur Navigasi (Header Sticky)
- **Kiri:** Logo horizontal Bless Auto (`logo-horizontal-light.png`) terbungkus `<Link href="/">`.
- **Tengah (Desktop):** `Beranda`, `Layanan`, `Cek Gejala` (`/#gejala`), `Tentang Kami`, `Kontak`.
- **Kanan:** Tombol CTA Oranye `"Booking Servis"` (`bg-brand-orange hover:bg-brand-orange-dark text-white rounded-xl px-5 py-2.5 text-sm font-semibold`) yang mengarah ke `/#booking` atau langsung buka form/WhatsApp.
- **Mobile (`< lg`):** Logo kiri + tombol menu hamburger (`Menu` / `X`) yang membuka slide-down / drawer bersih dengan seluruh tautan + tombol WhatsApp & Google Maps.
- **Sticky Behavior:** `sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80`.

---

### 5.3 Blueprint Section-by-Section Halaman Utama (`/`)

Urutan section dirancang mengikuti psikologi keputusan pemilik mobil (*Awareness → Trust → Self-Diagnosis → Solution → Proof → Action*):

#### Section 1 — Hero Section (`src/components/sections/HeroSection.tsx`)
- **Layout:** Grid 2 kolom di desktop (`lg:grid-cols-12`, 7 kolom kiri teks + 5 kolom kanan visual modern). Latar `#FFFFFF` dengan dekorasi geometris sangat halus (`#EBF3FB`).
- **Konten Kiri:**
  - **Pill Badge:** `Bengkel Spesialis Kaki-Kaki Mobil • Surakarta` (latar `bg-brand-blue-tint text-brand-blue`)
  - **Headline (`<h1>`):**
    `Kaki-Kaki Sehat,`
    `Perjalanan Lebih ` `<span class="text-brand-orange">Aman</span>`
  - **Subheadline:**
    `Solusi menyeluruh perbaikan racksteer, shock absorber, ball joint, tie rod, engine mounting, hingga bearing roda di Mojosongo, Surakarta. Pengerjaan presisi, transparan, dan bergaransi.`
  - **Dual CTA:**
    - Primary (`bg-brand-orange text-white`): `"Konsultasi & Booking Gratis"` (scroll ke `#booking` atau WhatsApp)
    - Secondary (`border border-brand-blue text-brand-blue hover:bg-brand-blue-tint`): `"Lihat Daftar Layanan"` (scroll ke `#layanan`)
  - **Micro-Trust Row (3 item dengan ikon centang oranye):**
    - `Pengecekan Kaki-Kaki Transparan`
    - `Pengerjaan Cepat & Bergaransi`
    - `Jl. Mr. Sartono, Mojosongo, Surakarta`
- **Konten Kanan:**
  - Frame kartu modern (`rounded-3xl overflow-hidden bg-brand-blue relative`) menampilkan foto komponen suspensi/coilover otomotif berkualitas tinggi dengan *overlay gradient* `#063B73` elegan + aksen garis miring oranye `#F58220` di sudut + *floating glass card* ringkas bertuliskan *"Mobil Sehat, Aktivitas Lancar!"* / *"Spesialis Segala Jenis Mobil"*.

#### Section 2 — Trust / Value Pillars Strip (`src/components/sections/TrustBar.tsx`)
- **Latar:** `bg-brand-blue text-white` (langsung mengambil karakter strip footer dari banner referensi `08.08.12.jpeg`).
- **Layout:** Grid 4 kolom (`grid-cols-2 lg:grid-cols-4 gap-6 py-8`).
- **4 Item:**
  1. `ShieldCheck` — **Teknisi Berpengalaman**: *Ditangani mekanik spesialis undercarriage & kemudi.*
  2. `Cog` — **Sparepart Berkualitas**: *Komponen pilihan teruji untuk daya tahan jangka panjang.*
  3. `Clock` — **Proses Cepat & Tepat**: *Diagnosa akurat tanpa tebak-tebakan, estimasi waktu jelas.*
  4. `Award` — **Bergaransi**: *Jaminan hasil pengerjaan demi ketenangan berkendara Anda.*

#### Section 3 — Interactive Symptom Checker (`src/components/sections/SymptomChecker.tsx`)
- **Anchor ID:** `#gejala`
- **Latar:** `bg-surface-muted` (`#F8FAFC`)
- **Eyebrow:** `DIAGNOSA AWAL`
- **Judul:** `Kenali Gejala Kaki-Kaki Mobil Bermasalah`
- **Subjudul:** `Pilih keluhan yang sedang Anda rasakan saat berkendara untuk melihat kemungkinan penyebab dan layanan yang tepat.`
- **Mekanisme Interaktif:**
  - Sisi kiri (atau tab pill horizontal di mobile): **6 Tombol Gejala Interaktif** yang dapat diklik.
  - Sisi kanan: **Panel Diagnosa Aktif** menampilkan penjelasan singkat, komponen yang berpotensi bermasalah, tautan ke layanan Bless Auto terkait, dan tombol *"Konsultasikan Gejala Ini via WhatsApp"* (pesan WA otomatis terisi dengan gejala yang dipilih!).
- **6 Data Gejala Wajib:**
  1. **Bunyi "Gluduk-Gluduk" di Jalan Rusak** → Kemungkinan penyebab: *Ball joint oblak, bushing arm pecah, link stabilizer aus, atau shock absorber lemah.* → Layanan terkait: `Kaki-Kaki`, `Ball Joint & Tie Rod`, `Stabilizer & Bushing`.
  2. **Setir Bergetar, Berat, atau Speling** → Kemungkinan penyebab: *Racksteer/EPS aus, tie rod & long tie rod longgar, atau bushing rack kemudi getas.* → Layanan terkait: `Racksteer`, `Ball Joint & Tie Rod`.
  3. **Mobil Terasa Limbung & Melayang** → Kemungkinan penyebab: *Shock absorber bocor/lemah, per melemah, atau karet stabilizer sudah keras.* → Layanan terkait: `Shock Absorber`, `Stabilizer & Bushing`.
  4. **Getaran Mesin Terasa hingga Kabin** → Kemungkinan penyebab: *Karet engine mounting retak, sobek, atau amblas sehingga tidak lagi meredam getaran mesin.* → Layanan terkait: `Engine Mounting`.
  5. **Suara Dengung dari Arah Roda** → Kemungkinan penyebab: *Bearing roda aus atau kering, dengung makin keras seiring peningkatan kecepatan.* → Layanan terkait: `Bearing Roda`.
  6. **Ban Aus Tidak Rata & Mobil Menarik ke Satu Sisi** → Kemungkinan penyebab: *Komponen tie rod/ball joint berubah sudut atau kaki-kaki perlu inspeksi & penyetelan ulang.* → Layanan terkait: `Ball Joint & Tie Rod`, `Kaki-Kaki`, `Sistem Rem & Disc Brake`.

#### Section 4 — Layanan Service Kami (`src/components/sections/ServicesGrid.tsx`)
- **Anchor ID:** `#layanan`
- **Latar:** `bg-white`
- **Eyebrow:** `LAYANAN SERVICE KAMI` (dengan garis oranye kiri)
- **Judul:** `Solusi Lengkap Kaki-Kaki & Kemudi Mobil`
- **Subjudul:** `Menangani perbaikan, rekondisi, hingga penggantian komponen kaki-kaki dengan standar presisi untuk berbagai merek mobil.`
- **Layout:** Grid 3 kolom di desktop (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`). Menampilkan **7 Layanan Inti** + **2 Layanan Pendukung** (total 9 kartu = simetris sempurna 3×3 di desktop!).
- **Struktur Setiap Kartu (Modern Minimalis):**
  - Ikon dalam kotak membulat (`w-12 h-12 rounded-xl bg-brand-orange-tint text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition-colors`).
  - Tag kecil opsional (`Layanan Utama` untuk 7 layanan banner).
  - Nama Layanan (`font-display font-bold text-xl text-brand-blue`).
  - Tagline 1 baris (sesuai banner) + deskripsi ringkas 2 baris.
  - Link bawah: `"Detail Layanan →"` menuju `/layanan/[slug]`.
- **Daftar Lengkap 9 Layanan:**
  1. `racksteer` — **Racksteer (Rack Steer & EPS)** — *"Setir lebih stabil, handling lebih presisi."*
  2. `engine-mounting` — **Engine Mounting** — *"Mengurangi getaran, mesin lebih stabil."*
  3. `kaki-kaki` — **Servis Kaki-Kaki (Undercarriage)** — *"Suspensi nyaman, terkendali di segala medan."*
  4. `shock-absorber` — **Shock Absorber (Shockbreaker)** — *"Redam getaran, perjalanan lebih nyaman."*
  5. `ball-joint-tie-rod` — **Ball Joint & Tie Rod** — *"Kemudi lebih ringan, lebih responsif."*
  6. `stabilizer-bushing` — **Stabilizer & Bushing** — *"Kestabilan tikungan maksimal, bebas bunyi."*
  7. `bearing-roda` — **Bearing Roda** — *"Putaran halus, bebas dengung, lebih awet."*
  8. `sistem-rem-disc-brake` — **Sistem Rem & Bubut Disc Brake** — *"Pengereman maksimal, halus, dan lebih aman."*
  9. `inspeksi-kaki-kaki` — **Inspeksi & Pengecekan Kaki-Kaki** — *"Diagnosa menyeluruh sebelum tindakan perbaikan."*

#### Section 5 — Alur Pengerjaan Transparan & Keunggulan (`src/components/sections/ProcessSteps.tsx`)
- **Latar:** `bg-surface-muted`
- **Eyebrow:** `STANDAR PELAYANAN`
- **Judul:** `Proses Pengerjaan Transparan dalam 4 Langkah`
- **Layout:** 4 kartu horizontal terhubung garis aksen tipis (vertikal di mobile) dengan nomor langkah `01`–`04` beraksen oranye:
  1. **01 — Pengecekan & Test Drive Awal**: Teknisi memeriksa kolong mobil dan komponen suspensi secara menyeluruh bersama Anda.
  2. **02 — Diagnosa & Estimasi Transparan**: Anda menerima penjelasan komponen yang rusak beserta rincian biaya sebelum pengerjaan dimulai. Tanpa biaya tersembunyi.
  3. **03 — Pengerjaan Presisi & Sparepart Berkualitas**: Perbaikan atau penggantian dilakukan secara teliti menggunakan peralatan tepat dan komponen teruji.
  4. **04 — Quality Control & Serah Terima Bergaransi**: Uji jalan (*test drive*) akhir untuk memastikan bunyi hilang dan handling kembali stabil, disertai garansi pengerjaan.

#### Section 6 — Promo / CTA Mid-Banner (`src/components/sections/PromoBanner.tsx`)
- **Latar:** Kartu lebar `rounded-3xl bg-brand-blue text-white` dengan aksen blok miring `#F58220` di sisi kanan (penghormatan minimalis pada sudut kanan bawah banner referensi!).
- **Konten:**
  - Headline: `"Mobil Sehat, Aktivitas Lancar!"`
  - Deskripsi: `"Jangan tunggu kerusakan kaki-kaki merembet ke ban dan komponen kemudi lainnya. Jadwalkan pengecekan mobil Anda di Bless Auto Surakarta hari ini."`
  - CTA Button: `"Jadwalkan Cek Kaki-Kaki"` (scroll ke `#booking` / buka WhatsApp).

#### Section 7 — Merek Mobil yang Ditangani & Galeri Bengkel (`src/components/sections/BrandsAndGallery.tsx`)
- **Latar:** `bg-white`
- **Bagian A — Merek Mobil:** Strip badge minimalis bersih (tanpa logo merek berhak cipta yang berisiko; gunakan *clean typographic pills* dengan border halus):
  `Toyota`, `Honda`, `Daihatsu`, `Mitsubishi`, `Suzuki`, `Nissan`, `Mazda`, `Hyundai`, `Wuling`, `KIA`, `Mercedes-Benz`, `BMW`, dan *"Semua Jenis MPV, SUV, Sedan & City Car"*.
- **Bagian B — Galeri Pengerjaan:** Grid 3 atau 4 kartu rasio `4:3` (`rounded-2xl overflow-hidden`) menampilkan dokumentasi layanan dengan caption ringkas (mis. *"Perbaikan Racksteer EPS"*, *"Penggantian Shock Absorber & Per"*, *"Inspeksi Ball Joint & Tie Rod"*, *"Penggantian Engine Mounting"*).

#### Section 8 — Testimoni Pelanggan (`src/components/sections/TestimonialsSection.tsx`)
- **Latar:** `bg-surface-muted`
- **Eyebrow:** `KATA PELANGGAN`
- **Judul:** `Dipercaya Pemilik Mobil di Surakarta & Sekitarnya`
- **Layout:** Grid 3 kolom kartu putih (`rounded-2xl border border-slate-200 p-6`).
- **Konten per Kartu:** 5 bintang warna `#F58220`, kutipan ulasan realistis & spesifik (mis. keluhan bunyi gluduk Avanza hilang, setir Brio kembali ringan, pengerjaan cepat dan transparan), nama pelanggan + tipe mobil (mis. *Budi S. — Toyota Innova*, *Rina W. — Honda HR-V*, *Hendra P. — Mitsubishi Xpander*).
- **Catatan Penting:** Beri komentar `// TODO_OWNER: Ganti dengan ulasan asli dari Google Maps Bless Auto` di `src/data/testimonials.ts`.

#### Section 9 — FAQ Accordion (`src/components/sections/FaqSection.tsx`)
- **Latar:** `bg-white`
- **Eyebrow:** `PERTANYAAN UMUM`
- **Judul:** `Yang Sering Ditanyakan Pelanggan`
- **Layout:** 2 kolom di desktop (kiri: judul + ajakan chat WA jika masih ada pertanyaan; kanan: daftar 6–7 item accordion bersih dengan animasi buka-tutup halus).
- **Daftar 7 Pertanyaan Wajib:**
  1. *Apakah bisa melakukan pengecekan kaki-kaki terlebih dahulu sebelum memutuskan servis?*
  2. *Berapa lama estimasi waktu pengerjaan servis kaki-kaki?*
  3. *Apakah Bless Auto melayani servis/rekondisi komponen sekaligus ganti sparepart baru?*
  4. *Bagaimana ketentuan garansi pengerjaan di Bless Auto?*
  5. *Apakah harus booking jadwal dulu sebelum datang ke bengkel?*
  6. *Merek dan jenis mobil apa saja yang bisa ditangani?*
  7. *Di mana lokasi persis bengkel Bless Auto dan bagaimana aksesnya?*

#### Section 10 — Booking Form & Lokasi Google Maps (`src/components/sections/BookingAndLocation.tsx`)
- **Anchor ID:** `#booking` dan `#lokasi`
- **Latar:** `bg-surface-muted`
- **Layout:** Grid 2 kolom seimbang (`lg:grid-cols-12`, 6 kolom kiri **Form Booking Online**, 6 kolom kanan **Kartu Lokasi + Google Maps Embed**).
- **Kolom Kiri — Form Reservasi WhatsApp:**
  - Field:
    1. Nama Lengkap (`required`)
    2. Nomor WhatsApp (`required`, validasi format nomor Indonesia)
    3. Merek & Tipe Mobil (`required`, contoh placeholder: `Toyota Avanza 2021`)
    4. Pilihan Layanan / Keluhan (`select` dari 9 layanan + opsi `"Belum yakin / Ingin cek kaki-kaki dulu"`)
    5. Rencana Tanggal Kunjungan (`input type="date"`, default minimal hari ini)
    6. Catatan Keluhan Tambahan (`textarea`, opsional, mis. *"Bunyi gluduk di roda depan kiri saat lewat polisi tidur"*)
  - Submit Button (`bg-brand-orange hover:bg-brand-orange-dark text-white w-full py-3.5 rounded-xl font-bold`):
    `"Kirim Booking via WhatsApp"`
  - Saat disubmit: Validasi semua input → buka tab baru `https://wa.me/{WHATSAPP_NUMBER}?text={encodedMessage}` + tampilkan *inline confirmation state* agar pengguna tahu pesan siap dikirim.
- **Kolom Kanan — Lokasi & Informasi Bengkel:**
  - Iframe Google Maps (`rounded-2xl overflow-hidden border border-slate-200 h-[280px] sm:h-[320px]`) mengarah ke `Jl. Mr. Sartono, Mojosongo, Kec. Jebres, Kota Surakarta, Jawa Tengah 57127` (`loading="lazy"`, `referrerPolicy="no-referrer-when-downgrade"`).
  - Kartu info ringkas di bawah peta:
    - **Alamat:** `Jl. Mr. Sartono, Mojosongo, Kec. Jebres, Kota Surakarta, Jawa Tengah 57127`
    - **Jam Operasional:** `Senin – Sabtu: 08.00 – 17.00 WIB` *(Minggu / Hari Libur: sesuai konfigurasi `site-config.ts`)*
    - **Tombol Aksi:** `"Buka Rute di Google Maps"` + `"Chat WhatsApp Langsung"`

#### Section 11 — Footer & Floating WhatsApp (`src/components/layout/Footer.tsx` & `FloatingWhatsApp.tsx`)
- **Footer (`bg-brand-blue text-white`):**
  - 4 kolom desktop:
    1. Brand: `logo-horizontal-dark.png` + deskripsi singkat + tagline *"Kaki-Kaki Sehat, Perjalanan Lebih Aman."*
    2. Navigasi Cepat: Beranda, Layanan, Cek Gejala, Tentang Kami, Kontak & Booking.
    3. Layanan Populer: Racksteer, Engine Mounting, Kaki-Kaki, Shock Absorber, Ball Joint & Tie Rod, Bearing Roda.
    4. Kontak & Lokasi: Alamat lengkap Surakarta, Jam Buka, Nomor WhatsApp, Media Sosial.
  - Bottom bar: `© {tahun} Bless Auto — Bengkel Spesialis Kaki-Kaki Mobil Surakarta. All rights reserved.`
- **Floating WhatsApp Button:**
  - Posisi: `fixed bottom-5 right-5 z-40`
  - Gaya: Tombol bulat/pill hijau WhatsApp (`#25D366`) atau aksen oranye-hijau bersih dengan ikon chat + label `"Chat CS"` di desktop (hanya ikon di mobile agar tidak menghalangi konten).

---

### 5.4 Blueprint Halaman Pendukung

1. **`/layanan` (`src/app/layanan/page.tsx`)**
   - Header halaman bersih (`bg-brand-blue-tint/50` atau putih beraksen) + Breadcrumb (`Beranda / Layanan`).
   - Katalog lengkap 9 layanan dengan filter kategori (`Semua`, `Kemudi & Racksteer`, `Suspensi & Peredam`, `Kaki-Kaki & Roda`, `Rem & Inspeksi`).
   - Komponen `SymptomChecker` dan `PromoBanner`.

2. **`/layanan/[slug]` (`src/app/layanan/[slug]/page.tsx`)**
   - Di-generate statis dengan `generateStaticParams()` untuk 9 slug layanan.
   - Dynamic `generateMetadata()` dengan judul SEO lokal, contoh: `"Servis Racksteer & EPS Mobil Surakarta | Bless Auto"`.
   - Konten:
     - Breadcrumb (`Beranda / Layanan / {Nama Layanan}`)
     - Hero Layanan (Judul, tagline, ringkasan, estimasi durasi, tombol *"Booking Layanan Ini via WA"* yang sudah pre-fill nama layanan)
     - 2 kolom: **"Tanda-Tanda Komponen Perlu Diservis"** (bullet list gejala) & **"Apa yang Kami Kerjakan"** (langkah pengerjaan)
     - Manfaat setelah servis & jaminan kualitas
     - Layanan terkait lainnya (3 kartu)

3. **`/tentang-kami` (`src/app/tentang-kami/page.tsx`)**
   - Cerita singkat & komitmen Bless Auto sebagai bengkel spesialis kaki-kaki di Mojosongo, Jebres, Surakarta.
   - 4 Pilar Keunggulan dengan penjelasan lebih mendalam.
   - 4 Langkah Alur Pengerjaan Transparan.
   - Fasilitas & Kenyamanan Pelanggan (ruang tunggu nyaman, konsultasi langsung dengan mekanik, estimasi transparan).
   - CTA menuju `/kontak`.

4. **`/kontak` (`src/app/kontak/page.tsx`)**
   - Header halaman + Breadcrumb.
   - Kartu ringkas: Alamat, WhatsApp/Telepon, Jam Operasional.
   - `BookingAndLocation` section (Form Booking + Peta Google Maps ukuran besar).

---

## 6. Skema Data & Integrasi WhatsApp Booking

### 6.1 Tipe Data Utama (`src/data/site-config.ts`)
```ts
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
  // TODO_OWNER: Perbarui nomor WhatsApp, jam buka, dan link media sosial resmi sebelum launch
  contact: {
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6281234567890",
    phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "0812-3456-7890",
    email: "halo@blessauto.id",
    instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/blessauto.solo",
  },
  hours: [
    { days: "Senin – Sabtu", time: "08.00 – 17.00 WIB" },
    { days: "Minggu & Hari Libur", time: "Tutup / Dengan Perjanjian" },
  ],
  maps: {
    directUrl:
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL ||
      "https://www.google.com/maps/search/?api=1&query=Jl.+Mr.+Sartono,+Mojosongo,+Kec.+Jebres,+Kota+Surakarta,+Jawa+Tengah+57127",
    embedUrl:
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ||
      "https://www.google.com/maps?q=Jl.+Mr.+Sartono,+Mojosongo,+Kec.+Jebres,+Kota+Surakarta,+Jawa+Tengah+57127&output=embed",
  },
} as const;
```

### 6.2 Tipe Data Layanan (`src/data/services.ts`)
```ts
export type ServiceCategory = "kemudi" | "suspensi" | "kaki-kaki" | "rem-inspeksi";

export interface ServiceItem {
  slug: string;
  name: string;
  shortTagline: string;
  category: ServiceCategory;
  isCoreBannerService: boolean; // true untuk 7 layanan utama di banner referensi
  iconName: string;             // nama ikon lucide-react
  summary: string;
  symptoms: string[];           // 3–5 gejala yang ditangani
  workSteps: string[];          // 3–4 tahapan pengerjaan
  benefits: string[];           // 3 manfaat utama
  estimatedDuration: string;    // mis. "1 – 3 Jam (tergantung kondisi)"
  seoTitle: string;
  seoDescription: string;
}
```

### 6.3 Helper WhatsApp (`src/lib/whatsapp.ts`)
Buat fungsi pembuat URL WhatsApp yang bersih dan ter-encode:
- `buildGeneralWhatsAppUrl(customText?: string): string`
- `buildSymptomWhatsAppUrl(symptomTitle: string): string`
- `buildBookingWhatsAppUrl(payload: BookingFormValues): string`

Contoh format pesan booking yang dihasilkan:
```text
Halo Admin Bless Auto Surakarta, saya ingin booking jadwal servis kaki-kaki:

- Nama: Budi Santoso
- No. WhatsApp: 0812xxxx
- Mobil: Toyota Innova 2019
- Layanan: Racksteer (Rack Steer & EPS)
- Rencana Kunjungan: 22 Desember 2026
- Keluhan: Setir bunyi klotok saat melewati jalan bergelombang

Mohon info ketersediaan jadwalnya. Terima kasih!
```

---

## 7. SEO Lokal Surakarta, Schema JSON-LD, Performa & Aksesibilitas

### 7.1 Metadata Global (`src/app/layout.tsx`)
- `title.default`: `"Bless Auto | Bengkel Spesialis Kaki-Kaki Mobil Surakarta"`
- `title.template`: `"%s | Bless Auto Surakarta"`
- `description`: Deskripsi kaya kata kunci lokal (kaki-kaki mobil, racksteer, shock absorber, Mojosongo, Jebres, Surakarta/Solo).
- `keywords`: `["bengkel kaki-kaki mobil solo", "bengkel kaki-kaki surakarta", "servis racksteer solo", "bengkel suspensi mojosongo jebres", "ganti shockbreaker solo", "engine mounting surakarta", "bless auto surakarta"]`
- `openGraph` & `twitter`: `locale: "id_ID"`, `type: "website"`, gambar preview `og-image.jpg` (`1200×630`).
- `lang="id"` pada tag `<html>`.

### 7.2 Structured Data JSON-LD (`src/lib/schema.ts`)
Sematkan `<script type="application/ld+json">` pada layout global dan halaman FAQ:
1. **`AutoRepair` (LocalBusiness):**
   - `name`: `"Bless Auto - Bengkel Spesialis Kaki-Kaki Mobil"`
   - `address`: `PostalAddress` lengkap (`Jl. Mr. Sartono, Mojosongo, Kec. Jebres`, `Surakarta`, `Jawa Tengah`, `57127`, `ID`)
   - `areaServed`: `["Surakarta", "Solo", "Karanganyar", "Sukoharjo", "Boyolali", "Sragen", "Klaten"]`
   - `openingHoursSpecification`, `telephone`, `url`, `image`
2. **`FAQPage` Schema:** Di-generate otomatis dari array `src/data/faq.ts`.

### 7.3 Target Performa & Aksesibilitas
- **Core Web Vitals:** LCP `< 2.5s`, CLS `< 0.05`, tidak ada render-blocking resource eksternal.
- **Gambar:** Semua menggunakan `next/image` dengan `sizes` yang akurat; hanya hero image & navbar logo yang diberi `priority`.
- **Aksesibilitas:**
  - Navigasi keyboard penuh (`focus-visible:outline-2 focus-visible:outline-brand-orange`).
  - Kontras warna memenuhi WCAG AA.
  - Atribut `aria-expanded`, `aria-controls` pada Accordion FAQ & Mobile Menu.
  - Label eksplisit (`<label htmlFor>`) pada setiap field form booking.
  - Hormati `prefers-reduced-motion` untuk semua animasi scroll.

---

## 8. Tahapan Eksekusi Step-by-Step (Fase 0 – Fase 7)

AI Agent harus mengeksekusi fase-fase berikut secara berurutan dan memverifikasi setiap fase sebelum lanjut:

### Fase 0 — Pengorganisasian & Persiapan Aset Brand
1. Buat folder `docs/references/` dan `public/images/brand/`, `public/images/hero/`, `public/images/services/`, `public/images/gallery/`.
2. Pindahkan/salin 6 file `WhatsApp Image *.jpeg` dari root ke `docs/references/` dengan nama deskriptif (agar root repository bersih dan file asli tetap aman sebagai arsip).
3. Proses aset logo ke `public/images/brand/`:
   - `logo-horizontal-light.png` (dari `08.06.55 (1).jpeg` — potong margin berlebih, hapus latar putih/watermark tipis menjadi transparan bersih).
   - `logo-horizontal-dark.png` (dari `08.06.55 (2).jpeg` — ekstrak teks & ikon putih bersih menjadi transparan agar mulus di atas `#063B73` maupun `#042952`).
   - `logo-icon-blue.png` (dari `08.06.55.jpeg` — latar transparan).
   - `logo-icon-dark.png` (dari `08.06.55 (3).jpeg` — latar `#063B73` utuh).
4. Siapkan aset visual pendukung (hero otomotif suspensi & foto galeri bengkel) secara lokal di `public/images/hero/` dan `public/images/gallery/` serta `public/og-image.jpg` (`1200×630` menggunakan komposisi `#063B73` + `#F58220` + logo putih Bless Auto).

### Fase 1 — Inisialisasi Proyek Next.js & Konfigurasi Dasar
1. Inisialisasi proyek Next.js (App Router, TypeScript, Tailwind CSS, ESLint, direktori `src/`):
   - Pastikan tidak menimpa `README.md`, `IMPLEMENTATION_PLAN.md`, `docs/`, atau `public/images/`.
2. Install dependensi: `lucide-react`, `framer-motion`, `clsx`, `tailwind-merge`.
3. Buat `.env.example` dan pastikan `.gitignore` mengabaikan `.env.local`, `.next/`, `node_modules/`.
4. Tempatkan `src/app/icon.png` (`512×512`) dan `src/app/apple-icon.png` (`180×180`) dari `logo-icon-dark.png`.

### Fase 2 — Design System, UI Primitives & Layout Shell
1. Konfigurasikan `src/app/globals.css` dengan seluruh token warna `#063B73`, `#F58220`, `#FFFFFF`, tipografi, dan *smooth scrolling* (`scroll-behavior: smooth`).
2. Konfigurasikan `src/app/layout.tsx` dengan `Plus_Jakarta_Sans` + `Inter`, metadata SEO global, dan injeksi JSON-LD `AutoRepair`.
3. Bangun komponen UI dasar (`src/components/ui/`):
   - `Container.tsx`
   - `Button.tsx` (varian: `primary` oranye, `secondary` biru `#063B73`, `outline`, `ghost`)
   - `SectionHeading.tsx` (eyebrow dengan garis oranye + H2 + subjudul opsional)
   - `Badge.tsx`
   - `Accordion.tsx`
4. Bangun shell navigasi (`src/components/layout/`):
   - `Navbar.tsx` (sticky, responsif dengan drawer mobile)
   - `Footer.tsx` (latar `#063B73`, logo putih, 4 kolom, link cepat)
   - `FloatingWhatsApp.tsx`

### Fase 3 — Data Layer & Business Utilities
1. Implementasikan `src/data/site-config.ts` dengan seluruh data resmi Bless Auto & penanda `TODO_OWNER`.
2. Implementasikan `src/data/services.ts` berisi 9 layanan lengkap (7 layanan inti banner + 2 layanan pendukung).
3. Implementasikan `src/data/symptoms.ts` berisi 6 gejala kerusakan kaki-kaki lengkap dengan mapping `serviceSlugs`.
4. Implementasikan `src/data/faq.ts` (7 FAQ) dan `src/data/testimonials.ts` (3–6 testimoni awal dengan penanda placeholder).
5. Implementasikan `src/lib/whatsapp.ts`, `src/lib/schema.ts`, dan `src/lib/cn.ts`.

### Fase 4 — Pembangunan Section Halaman Utama (`/`)
Implementasikan seluruh section pada `src/components/sections/` dan rangkai di `src/app/page.tsx`:
1. `HeroSection.tsx`
2. `TrustBar.tsx`
3. `SymptomChecker.tsx` (interaktif)
4. `ServicesGrid.tsx`
5. `ProcessSteps.tsx`
6. `PromoBanner.tsx`
7. `BrandsAndGallery.tsx`
8. `TestimonialsSection.tsx`
9. `FaqSection.tsx` (interaktif + FAQ JSON-LD)
10. `BookingAndLocation.tsx` (Form booking WhatsApp + Google Maps embed)

### Fase 5 — Halaman Pendukung & Routing Dinamis
1. Bangun `/layanan` (`src/app/layanan/page.tsx`) dengan filter kategori interaktif.
2. Bangun `/layanan/[slug]` (`src/app/layanan/[slug]/page.tsx`) dengan `generateStaticParams`, `generateMetadata`, konten gejala-tindakan-manfaat, dan CTA booking spesifik layanan.
3. Bangun `/tentang-kami` (`src/app/tentang-kami/page.tsx`).
4. Bangun `/kontak` (`src/app/kontak/page.tsx`).
5. Bangun halaman `src/app/not-found.tsx` bertema Bless Auto dengan tombol kembali ke Beranda.

### Fase 6 — SEO Teknis, Polish & Micro-Interactions
1. Implementasikan `src/app/sitemap.ts` (mencakup `/`, `/layanan`, semua `/layanan/[slug]`, `/tentang-kami`, `/kontak`).
2. Implementasikan `src/app/robots.ts`.
3. Tambahkan transisi *scroll reveal* yang halus & ringan (hanya `opacity` + `translateY` kecil `12px–16px`, durasi `0.4s`, `viewport={{ once: true }}`, patuh `prefers-reduced-motion`).
4. Periksa konsistensi warna, padding, tipografi, dan proporsi logo di seluruh halaman.

### Fase 7 — Quality Assurance, Build & Verifikasi Visual
1. Jalankan:
   - `npx tsc --noEmit` (wajib 0 error)
   - `npm run lint` (wajib 0 error)
   - `npm run build` (wajib sukses dan seluruh 9 halaman `/layanan/[slug]` ter-prerender statis)
2. Jalankan server lokal (`npm run dev` atau `npm run start`) dan lakukan inspeksi visual pada 3 ukuran layar:
   - **Mobile:** `375×812`
   - **Tablet:** `768×1024`
   - **Desktop:** `1440×900`
3. Uji seluruh alur interaktif secara langsung:
   - Klik semua tab gejala di `SymptomChecker` dan cek URL WhatsApp yang terbentuk.
   - Buka & tutup item di `FaqSection`.
   - Submit `BookingForm` dengan data valid & tidak valid (uji pesan validasi dan format teks WhatsApp).
   - Navigasi ke `/layanan`, salah satu `/layanan/racksteer`, `/tentang-kami`, `/kontak`, serta uji menu mobile drawer.
   - Pastikan tidak ada *horizontal overflow*, gambar pecah (*broken image*), atau teks terpotong.

---

## 9. Daftar Verifikasi QA & Acceptance Criteria

Proyek dianggap **SELESAI (*Done*)** hanya jika seluruh kriteria berikut terpenuhi:

- [ ] Seluruh aset logo asli di root sudah dirapikan ke `public/images/brand/` dan `docs/references/` tanpa file duplikat berantakan di root.
- [ ] Logo Bless Auto tampil bersih dan proporsional pada Header (latar putih) dan Footer (latar `#063B73`) tanpa kotak warna latar yang janggal.
- [ ] Palet warna dominan `#FFFFFF` dengan aksen `#063B73` dan `#F58220` terasa modern, minimalis, dan konsisten di semua halaman.
- [ ] Alamat lengkap `Jl. Mr. Sartono, Mojosongo, Kec. Jebres, Kota Surakarta, Jawa Tengah 57127` tampil akurat di lokasi, footer, metadata, dan Google Maps embed.
- [ ] Seluruh 7 layanan dari banner + 2 layanan pendukung tersedia lengkap beserta halaman detail `/layanan/[slug]`.
- [ ] Fitur interaktif `SymptomChecker`, `FaqSection`, filter `/layanan`, dan `BookingForm` WhatsApp berfungsi 100% tanpa error di console browser.
- [ ] Tidak ada copywriting yang menyalin klaim/merek milik pihak lain (`jantrakakikaki`).
- [ ] Responsif sempurna pada Mobile (375px), Tablet (768px), dan Desktop (1440px) tanpa *horizontal scroll*.
- [ ] `npx tsc --noEmit`, `npm run lint`, dan `npm run build` lulus tanpa error.
- [ ] `sitemap.xml`, `robots.txt`, Open Graph metadata, dan JSON-LD `AutoRepair` terverifikasi aktif.

---

## 10. Checklist Handoff Pemilik Bisnis (`TODO_OWNER`)

Setelah AI Agent menyelesaikan pembangunan website, pemilik **Bless Auto** cukup mengganti item-item berikut sebelum *go-live* ke domain produksi:

1. **Nomor WhatsApp & Telepon Resmi:** Perbarui `NEXT_PUBLIC_WHATSAPP_NUMBER` dan `NEXT_PUBLIC_PHONE_DISPLAY` di `.env.local` / Vercel Environment Variables (atau langsung di `src/data/site-config.ts`).
2. **Pin Google Maps Akurat:** Jika Bless Auto sudah terdaftar sebagai Google Business Profile, ganti `NEXT_PUBLIC_GOOGLE_MAPS_URL` dan `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` dengan link & embed *Place ID* resmi agar titik pin tepat di depan bengkel.
3. **Jam Operasional & Syarat Garansi:** Sesuaikan jam buka aktual (termasuk hari Minggu/libur) dan detail masa garansi (misal 6 bulan / 1 tahun) di `src/data/site-config.ts` dan `src/data/faq.ts`.
4. **Akun Media Sosial:** Isi URL Instagram, TikTok, atau Facebook resmi Bless Auto.
5. **Foto Bengkel Asli:** Ganti gambar placeholder di `public/images/hero/` dan `public/images/gallery/` dengan foto asli area bengkel, teknisi, dan dokumentasi *before-after* pengerjaan kaki-kaki.
6. **Testimoni Riil:** Perbarui `src/data/testimonials.ts` dengan ulasan asli pelanggan Bless Auto dari Google Maps.
7. **Domain & Deployment:** Hubungkan repository GitHub ke Vercel / Cloudflare Pages, atur domain kustom (mis. `blessauto.id`), dan daftarkan `sitemap.xml` ke Google Search Console.
