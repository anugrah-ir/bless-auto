import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import { siteConfig } from "@/data/site-config";

const microTrustItems = [
  "Pengecekan Kaki-Kaki Transparan",
  "Pengerjaan Cepat & Bergaransi",
  "Jl. Mr. Sartono, Mojosongo, Surakarta",
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-surface-white pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
      {/* Subtle minimalist geometric tint + watermark */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-brand-blue-tint/70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-12 h-[380px] w-[380px] rounded-full bg-brand-orange-tint/90 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-16 -left-16 hidden opacity-[0.035] select-none lg:block"
        aria-hidden="true"
      >
        <Image
          src="/images/brand/logo-icon-blue.png"
          alt=""
          width={380}
          height={300}
          className="h-auto w-[340px]"
        />
      </div>

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-7">
            <Badge tone="orange" className="py-1.5 text-xs sm:text-[13px]">
              <MapPin className="h-3.5 w-3.5 text-brand-orange" aria-hidden="true" />
              Bengkel Spesialis Kaki-Kaki Mobil • Surakarta
            </Badge>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-brand-blue sm:text-5xl lg:text-[3.5rem]">
              Kaki-Kaki Sehat,
              <br />
              Perjalanan Lebih{" "}
              <span className="relative inline-block text-brand-orange">
                Aman
                <span
                  className="mt-1 block h-1.5 w-full rounded-full bg-brand-orange"
                  aria-hidden="true"
                />
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              Solusi menyeluruh perbaikan racksteer, shock absorber, ball joint,
              tie rod, engine mounting, hingga bearing roda di Mojosongo,
              Surakarta. Pengerjaan presisi, transparan, dan bergaransi.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/#booking"
                className={buttonVariants({
                  variant: "primary",
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                Konsultasi & Booking Gratis
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/#layanan"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                Lihat Daftar Layanan
              </Link>
            </div>

            <ul className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2.5">
              {microTrustItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm font-medium text-text-secondary"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-orange-tint text-brand-orange">
                    <CheckCircle2
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Visual Column */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Controlled diagonal orange accent behind frame (DNA from brand reference) */}
              <div
                className="pointer-events-none absolute -top-3 -right-3 h-36 w-36 rounded-tr-3xl bg-brand-orange sm:-top-4 sm:-right-4"
                style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%)" }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-3 -left-3 h-24 w-24 rounded-bl-3xl bg-brand-orange sm:-bottom-4 sm:-left-4"
                style={{ clipPath: "polygon(0 0, 0 100%, 100% 100%)" }}
                aria-hidden="true"
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-brand-blue shadow-2xl shadow-brand-blue/15">
                <Image
                  src="/images/hero/hero-suspension.jpg"
                  alt="Komponen suspensi depan, coilover shock absorber, control arm, dan piringan rem mobil di bengkel modern Bless Auto"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-brand-blue-dark/90 via-brand-blue/20 to-transparent"
                  aria-hidden="true"
                />

                {/* Subtle floating glass badge */}
                <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-white/20 border-l-4 border-l-brand-orange bg-brand-blue-dark/75 p-4 backdrop-blur-md sm:right-5 sm:bottom-5 sm:left-5">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-orange text-white shadow-sm">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-white sm:text-[15px]">
                        {siteConfig.taglineSecondary}
                      </p>
                      <p className="text-xs text-blue-100 sm:text-[13px]">
                        Spesialis Segala Jenis Mobil • MPV, SUV, Sedan & City Car
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
