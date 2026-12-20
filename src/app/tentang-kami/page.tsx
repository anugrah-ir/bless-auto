import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Coffee,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PillarIcon } from "@/components/ui/ServiceIcon";
import { buttonVariants } from "@/components/ui/Button";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { valuePillars } from "@/data/content";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Mengenal Bless Auto — bengkel spesialis kaki-kaki, kemudi, dan suspensi mobil di Jl. Mr. Sartono, Mojosongo, Jebres, Kota Surakarta. Jujur, transparan, dan bergaransi.",
};

const facilities = [
  {
    icon: Coffee,
    title: "Ruang Tunggu Nyaman",
    description:
      "Area tunggu bersih agar Anda tetap nyaman selama proses inspeksi maupun pengerjaan berlangsung.",
  },
  {
    icon: MessageSquare,
    title: "Konsultasi Langsung dengan Mekanik",
    description:
      "Kami menunjukkan langsung kondisi komponen di kolong mobil dan menjelaskan prioritas perbaikannya.",
  },
  {
    icon: ClipboardCheck,
    title: "Estimasi Biaya Transparan",
    description:
      "Tidak ada penggantian komponen atau biaya tambahan tanpa persetujuan Anda terlebih dahulu.",
  },
  {
    icon: ShieldCheck,
    title: "Uji Jalan & Garansi",
    description:
      "Setiap pengerjaan ditutup dengan test drive bersama serta jaminan garansi sesuai jenis layanan.",
  },
];

export default function TentangKamiPage() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-border-subtle bg-brand-blue-tint/45 py-12 sm:py-16">
        <Container>
          <Breadcrumb
            items={[
              { label: "Beranda", href: "/" },
              { label: "Tentang Kami" },
            ]}
          />
          <div className="mt-5 max-w-3xl">
            <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-brand-blue sm:text-4xl lg:text-5xl">
              Tentang {siteConfig.brandName} Surakarta
            </h1>
            <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
              {siteConfig.taglinePrimary} — komitmen sederhana kami sebagai
              bengkel spesialis kaki-kaki mobil di Mojosongo, Jebres, Kota
              Surakarta.
            </p>
          </div>
        </Container>
      </section>

      {/* Story */}
      <section className="bg-surface-white py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border-subtle shadow-lg shadow-brand-blue/8">
                <Image
                  src="/images/gallery/undercarriage-inspection.jpg"
                  alt="Teknisi Bless Auto melakukan inspeksi kaki-kaki bawah mobil di atas lift hidrolik"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Cerita & Komitmen"
                title="Fokus pada Presisi, Kejujuran Diagnosa, dan Kenyamanan Berkendara"
              />
              <p className="mt-5 text-base leading-relaxed text-text-secondary">
                Banyak pemilik mobil menunda servis kaki-kaki karena khawatir
                biaya tidak jelas atau salah diagnosa. Di{" "}
                <strong className="font-semibold text-brand-blue">
                  Bless Auto
                </strong>
                , kami membangun standar kerja yang bersih, terukur, dan mudah
                dipahami—baik bagi penggemar otomotif maupun pengguna mobil
                harian.
              </p>
              <p className="mt-4 text-base leading-relaxed text-text-secondary">
                Berlokasi strategis di {siteConfig.address.full}, kami melayani
                pemilik kendaraan dari Kota Surakarta (Solo), Karanganyar,
                Sukoharjo, Boyolali, Sragen, hingga Klaten.
              </p>
              <ul className="mt-6 space-y-2.5">
                {[
                  "Pemeriksaan kaki-kaki dilakukan terbuka bersama pelanggan",
                  "Rekomendasi perbaikan berbasis kondisi riil komponen",
                  "Melayani perbaikan racksteer, suspensi, rem, dan inspeksi",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm font-medium text-text-primary sm:text-[15px]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 4 Value Pillars */}
      <section className="bg-brand-blue py-14 text-white sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="4 Pilar Keunggulan"
            title="Mengapa Memilih Bless Auto?"
            align="center"
            inverted
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {valuePillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-white/15 bg-white/8 p-6"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-orange text-white">
                  <PillarIcon name={pillar.iconName} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-blue-100">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ProcessSteps />

      {/* Facilities */}
      <section className="bg-surface-white py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Fasilitas & Kenyamanan"
            title="Pengalaman Servis yang Rapi & Menyenangkan"
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {facilities.map((facility) => {
              const Icon = facility.icon;
              return (
                <div
                  key={facility.title}
                  className="rounded-2xl border border-border-subtle bg-surface-muted/60 p-6"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue-tint text-brand-blue">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-brand-blue">
                    {facility.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {facility.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border-subtle bg-brand-blue-tint/50 p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="font-display text-xl font-bold text-brand-blue sm:text-2xl">
                Siap mengecek kondisi kaki-kaki mobil Anda?
              </h2>
              <p className="mt-1 text-sm text-text-secondary sm:text-[15px]">
                Kunjungi bengkel kami di Mojosongo atau jadwalkan waktu terbaik
                Anda secara online.
              </p>
            </div>
            <Link
              href="/kontak"
              className={buttonVariants({
                variant: "primary",
                size: "lg",
                className: "shrink-0",
              })}
            >
              Hubungi & Booking
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
