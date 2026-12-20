# Bless Auto — Official Website for Car Suspension & Undercarriage Specialist Workshop (Surakarta)

> **Quick Guide for AI Agents:** Before writing any code or modifying the project structure, read [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md) thoroughly. It contains the full architecture, design system, asset mapping, content blueprint, and step-by-step execution phases.

---

## 1. Project Overview

**Bless Auto** is the official company profile, service catalog, symptom-checker education hub, and WhatsApp booking website for **Bless Auto — Bengkel Spesialis Kaki-Kaki Mobil** (car suspension, steering, and undercarriage specialist workshop) located in Surakarta (Solo), Central Java, Indonesia.

The website follows a **Modern Minimalist** design approach—translating the energetic, precision-driven visual identity of Bless Auto's brand materials into a clean web experience with generous whitespace, sharp typographic hierarchy, and a fast, mobile-first customer conversion flow.

### Business Identity

| Attribute | Details |
| :--- | :--- |
| **Brand Name** | Bless Auto |
| **Primary Tagline** | *Kaki-Kaki Sehat, Perjalanan Lebih Aman* ("Healthy Undercarriage, Safer Journey") |
| **Secondary Tagline** | *Mobil Sehat, Aktivitas Lancar!* ("Healthy Car, Smooth Daily Activities!") |
| **Business Category** | Car Suspension & Undercarriage Specialist Workshop (*Bengkel Spesialis Kaki-Kaki Mobil*) |
| **Full Address** | Jl. Mr. Sartono, Mojosongo, Kec. Jebres, Kota Surakarta, Jawa Tengah 57127, Indonesia |
| **Local SEO Target Area** | Surakarta (Solo), Mojosongo, Jebres, Karanganyar, Sukoharjo, Boyolali, Sragen, Klaten (Greater Solo / Solo Raya) |
| **Website Content Language** | Indonesian (*Bahasa Indonesia* — professional, approachable, and easy for car owners to understand) |
| **Content Reference** | `https://www.jantrakakikaki.com` *(for content structure & service coverage inspiration only — do NOT copy third-party copywriting, brand names, or claims verbatim)* |
| **Theme & Design Reference** | `WhatsApp Image 2026-12-19 at 08.08.12.jpeg` *(adapted into a **modern minimalist** web design)* |

---

## 2. Visual Identity & Color Palette

| Color Role | Token Name | HEX Code | Primary Usage |
| :--- | :--- | :--- | :--- |
| **Primary** | `brand-blue` | `#063B73` | Main headings, brand authority elements, secondary buttons, dark sections, footer, subtle diagonal accents |
| **Primary Dark** | `brand-blue-dark` | `#042952` | Hover state for blue buttons, dark hero/footer gradients |
| **Primary Tint** | `brand-blue-tint` | `#EBF3FB` | Soft badges, card highlights, secondary icon containers |
| **Secondary / Accent** | `brand-orange` | `#F58220` | Primary CTAs (*Booking / Consultation*), accent bars, icon badges, headline keyword highlights |
| **Secondary Dark** | `brand-orange-dark` | `#DC6E10` | Hover state for orange CTA buttons |
| **Secondary Tint** | `brand-orange-tint` | `#FFF4EB` | Soft highlight surfaces for symptom/alert accents |
| **Background** | `surface-white` | `#FFFFFF` | Dominant page background for a clean, minimalist feel |
| **Surface Subtle** | `surface-muted` | `#F8FAFC` | Subtle alternating section background without harsh dividers |
| **Border** | `border-subtle` | `#E2E8F0` | Card outlines, form inputs, hairline dividers |
| **Text Primary** | `text-primary` | `#0F172A` | Primary body copy for optimal contrast (WCAG AAA) |
| **Text Muted** | `text-secondary` | `#475569` | Supporting descriptions, captions, metadata |

---

## 3. Existing Asset Inventory in Repository

At initial repository setup, there are **6 `.jpeg` image files** located in the root directory. The AI Agent **must** organize and process these assets into `public/images/brand/` and `docs/references/` (following Phase 0 in `IMPLEMENTATION_PLAN.md`) without losing the original source files.

| Original File (Root) | Dimensions (px) | Size | Visual Description | Target Path & Intended Usage |
| :--- | :---: | :---: | :--- | :--- |
| `WhatsApp Image 2026-12-19 at 08.06.55.jpeg` | `961 × 895` | 41.2 KB | **Logomark / Icon only** — dynamic angular blue-gradient "B"/lightning mark with a 4-point star negative space, on white background | `public/images/brand/logo-icon-blue.png` *(extract transparent background)* — brand icon, subtle watermark, decorative accent |
| `WhatsApp Image 2026-12-19 at 08.06.55 (1).jpeg` | `1600 × 532` | 59.4 KB | **Horizontal Logo (Light Mode)** — blue icon + slanted bold *"Bless Auto"* wordmark on white background with faint corner watermarks | `public/images/brand/logo-horizontal-light.png` *(trim & remove white background)* — **Primary Navbar / Header logo** |
| `WhatsApp Image 2026-12-19 at 08.06.55 (2).jpeg` | `1600 × 532` | 54.8 KB | **Horizontal Logo (Dark Mode)** — pure white icon + white *"Bless Auto"* wordmark on `#063B73` deep blue background | `public/images/brand/logo-horizontal-dark.png` — **Dark Footer (`#063B73`)**, Open Graph banner |
| `WhatsApp Image 2026-12-19 at 08.06.55 (3).jpeg` | `961 × 895` | 38.0 KB | **Inverted Logomark (Dark Mode)** — white "B" emblem on solid `#063B73` blue background | `public/images/brand/logo-icon-dark.png` — **Favicon**, `apple-touch-icon`, PWA icon, social avatar |
| `WhatsApp Image 2026-12-19 at 08.07.14.jpeg` | `468 × 438` | 27.2 KB | **Stacked / Vertical Logo** — blue icon, *"Bless Auto"* wordmark, and *"Bengkel Specialis Kaki-kaki Mobil"* text on light gray background | `docs/references/logo-stacked-original.jpeg` *(Archive only: contains spelling typo `"Specialis"` and low-res gray backdrop; render horizontal logo + HTML text `"Bengkel Spesialis Kaki-Kaki Mobil"` in UI instead)* |
| `WhatsApp Image 2026-12-19 at 08.08.12.jpeg` | `1600 × 800` | 191.6 KB | **Brand Theme & Design Reference Banner** — showcases blue/orange/white palette, diagonal cuts, 7 core services, 4 value pillars, and 2 taglines | `docs/references/design-reference-banner.jpeg` — **Design & content reference only** (do not embed raw as a website hero image) |

---

## 4. Service Scope & Core Website Features

### 7 Core Services (from Bless Auto Brand Reference)
1. **Racksteer (Rack Steer / EPS)** — More stable steering, more precise handling.
2. **Engine Mounting** — Reduces vibration, keeps the engine stable.
3. **Kaki-Kaki (Undercarriage & Suspension)** — Comfortable suspension, controlled across all road conditions.
4. **Shock Absorber (Shockbreaker)** — Absorbs impacts for a smoother, more comfortable ride.
5. **Ball Joint & Tie Rod** — Lighter, more responsive steering control.
6. **Stabilizer & Bushing** — Dampens lateral body roll, maximizes cornering stability, eliminates knocking noises.
7. **Bearing Roda (Wheel Bearings)** — Smooth rotation, hum-free driving, longer durability.

### Complementary Services (Industry Reference Inspired)
8. **Sistem Rem & Bubut Disc Brake (Brake System & Rotor Resurfacing)** — Maximum braking performance without steering shudder.
9. **Inspeksi & Pengecekan Kaki-Kaki (Undercarriage Inspection)** — Comprehensive underbody checkup before any repair decision.

### Key Website Features
- **Modern Minimalist Hero Section** with instant CTAs (WhatsApp Consultation/Booking & Service Directory).
- **4 Value Pillars Strip**: *Teknisi Berpengalaman* (Experienced Technicians), *Sparepart Berkualitas* (Quality Spare Parts), *Proses Cepat & Tepat* (Fast & Accurate Process), and *Bergaransi* (Warranty-Backed).
- **Interactive Symptom Checker (*"Kenali Gejala Kaki-Kaki"*)**: Visitors select a driving symptom (e.g., clunking over bumps, vibrating/heavy steering, body roll/swaying, uneven tire wear, wheel humming) to see likely causes, matching Bless Auto services, and a pre-filled WhatsApp consultation CTA.
- **Service Catalog & Individual Detail Pages (`/layanan/[slug]`)**: Detailed symptoms, repair workflow, benefits, and estimated duration for customer education and local SEO.
- **Transparent 4-Step Workflow**: Inspection & Diagnosis → Transparent Quote & Approval → Precision Repair → Final Test Drive & Warranty Handover.
- **Supported Car Brands** & **Workshop Service Gallery**.
- **Customer Testimonials** & **Interactive FAQ Accordion**.
- **Online Booking Form integrated with WhatsApp** (formats a clean, structured WhatsApp booking message with zero backend maintenance required).
- **Interactive Google Maps Embed** for `Jl. Mr. Sartono, Mojosongo, Kec. Jebres, Kota Surakarta, Jawa Tengah 57127`.
- **Complete Local SEO**: Meta tags, Open Graph preview, `sitemap.xml`, `robots.txt`, and JSON-LD `AutoRepair` + `FAQPage` structured data.

---

## 5. Recommended Tech Stack

| Layer | Technology | Rationale |
| :--- | :--- | :--- |
| **Framework** | Next.js 15+ (App Router) | High performance, strong local SEO for Surakarta/Solo queries, built-in `next/image` optimization, static generation for `/layanan/[slug]` |
| **Language** | TypeScript (`strict` mode) | Strong typing for service catalog, business config, and booking form validation |
| **Styling** | Tailwind CSS v4 | Fast development, clean design tokens (`#063B73` / `#F58220` / `#FFFFFF`), tiny CSS bundle |
| **Typography** | `Plus Jakarta Sans` (Display/UI) + `Inter` (Body) via `next/font/google` | Modern minimalist aesthetic, crisp readability, zero layout shift (CLS = 0) |
| **Icons** | `lucide-react` | Clean, lightweight, consistent thin-stroke icons |
| **Animations** | `framer-motion` (or `motion`) + CSS transitions | Refined micro-interactions and scroll reveals respecting `prefers-reduced-motion` |
| **Form Validation** | Lightweight TypeScript validation (or Zod + React Hook Form) | Clean client-side booking validation with clear user feedback |
| **Deployment** | Vercel / Cloudflare Pages / Static Export | Zero-config deployment, automatic HTTPS, fast Indonesian CDN edge delivery |

---

## 6. Target Directory Structure

```text
bless-auto/
├── docs/
│   └── references/                  # Archived original reference files (design banner & raw logos)
├── public/
│   ├── images/
│   │   ├── brand/                   # Cleaned brand logos (light, dark, icon)
│   │   ├── hero/                    # High-quality suspension/workshop hero visuals
│   │   ├── services/                # Visual assets for 7+2 services
│   │   └── gallery/                 # Workshop & repair documentation photos
│   └── og-image.jpg                 # Social / WhatsApp link preview image (1200x630)
├── src/
│   ├── app/
│   │   ├── layout.tsx               # Root layout, fonts, global metadata, JSON-LD, Navbar, Footer
│   │   ├── page.tsx                 # Home Landing Page
│   │   ├── globals.css              # Design tokens (@theme), utilities, base styles
│   │   ├── robots.ts                # robots.txt generator
│   │   ├── sitemap.ts               # sitemap.xml generator
│   │   ├── layanan/
│   │   │   ├── page.tsx             # Full services directory + Symptom Checker
│   │   │   └── [slug]/
│   │   │       └── page.tsx         # Individual service detail pages (local SEO)
│   │   ├── tentang-kami/
│   │   │   └── page.tsx             # About Bless Auto, workflow, facilities, quality standards
│   │   └── kontak/
│   │       └── page.tsx             # Booking form, Google Maps, operating hours, contact info
│   ├── components/
│   │   ├── layout/                  # Navbar, MobileDrawer, Footer, FloatingWhatsApp
│   │   ├── sections/                # HeroSection, TrustBar, SymptomChecker, ServicesGrid,
│   │   │                            # ProcessSteps, PromoBanner, BrandsAndGallery,
│   │   │                            # TestimonialsSection, FaqSection, BookingAndLocation
│   │   └── ui/                      # Button, Badge, Card, Container, SectionHeading, Accordion
│   ├── data/
│   │   ├── site-config.ts           # Single Source of Truth (brand, address, WA, hours, maps)
│   │   ├── services.ts              # Structured data for 7+2 services
│   │   ├── symptoms.ts              # Symptom-to-service diagnostic mapping
│   │   ├── faq.ts                   # Frequently Asked Questions data
│   │   └── testimonials.ts          # Customer reviews (flagged as placeholders until real data is added)
│   └── lib/
│       ├── whatsapp.ts              # Structured WhatsApp booking & consultation URL builders
│       ├── schema.ts                # JSON-LD AutoRepair & FAQPage schema generators
│       └── cn.ts                    # Tailwind class merge helper (clsx + tailwind-merge)
├── .env.example                     # Environment variable template (WhatsApp number, Maps URL, etc.)
├── IMPLEMENTATION_PLAN.md           # Comprehensive step-by-step blueprint for AI Agents
└── README.md                        # This documentation file
```

---

## 7. Business Configuration (`.env.local` & `site-config.ts`)

Operational details that may change over time are centralized in `src/data/site-config.ts` with environment variable overrides (`.env.example`):

```env
NEXT_PUBLIC_SITE_URL=https://blessauto.id
NEXT_PUBLIC_WHATSAPP_NUMBER=6281234567890
NEXT_PUBLIC_PHONE_DISPLAY=0812-3456-7890
NEXT_PUBLIC_INSTAGRAM_URL=https://instagram.com/blessauto.solo
NEXT_PUBLIC_GOOGLE_MAPS_URL=https://maps.google.com/?q=Jl.+Mr.+Sartono,+Mojosongo,+Kec.+Jebres,+Kota+Surakarta,+Jawa+Tengah+57127
NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL=https://www.google.com/maps?q=Jl.+Mr.+Sartono,+Mojosongo,+Kec.+Jebres,+Kota+Surakarta,+Jawa+Tengah+57127&output=embed
```

> **Note for Business Owner:** Replace the placeholder WhatsApp number, social media links, exact operating hours, official warranty terms, Google Maps Place ID, real workshop photography, and genuine customer testimonials before launching to production. See Section 10 of `IMPLEMENTATION_PLAN.md` for the complete handoff checklist.

---

## 8. Running the Project Locally (Post-Implementation)

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template
cp .env.example .env.local

# 3. Start development server
npm run dev

# 4. Run code quality & production build checks
npm run lint
npx tsc --noEmit
npm run build
```

Open `http://localhost:3000` in your browser to preview the application.

---

## 9. Execution Guidelines for AI Agents

If you are an AI coding agent tasked with building this website:
1. Read [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md) end-to-end before starting.
2. Follow the phases in strict order: **Asset Prep → Project Scaffolding → Design Tokens & Layout → Data Layer → Homepage Sections → Subpages → SEO & Integrations → QA & Visual Verification**.
3. Keep all business data centralized in `src/data/site-config.ts`—never scatter hardcoded phone numbers, addresses, or links across components.
4. Maintain the **Modern Minimalist** visual balance: ~70% White (`#FFFFFF` / `#F8FAFC`), ~20% Deep Blue (`#063B73`), and ~10% Orange (`#F58220`). Avoid crowded print-poster layouts.
5. Verify responsive layouts across **Mobile (375px)**, **Tablet (768px)**, and **Desktop (1440px)**, and confirm `npx tsc --noEmit`, `npm run lint`, and `npm run build` all pass with zero errors.
