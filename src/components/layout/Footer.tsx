import Link from "next/link";
import Image from "next/image";
import { Clock, Instagram, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site-config";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

const quickLinks = [
  { label: "Beranda", href: "/" },
  { label: "Layanan", href: "/layanan" },
  { label: "Cek Gejala", href: "/#gejala" },
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "Kontak & Booking", href: "/kontak" },
];

const popularServices = [
  { label: "Racksteer", href: "/layanan/racksteer" },
  { label: "Engine Mounting", href: "/layanan/engine-mounting" },
  { label: "Servis Kaki-Kaki", href: "/layanan/kaki-kaki" },
  { label: "Shock Absorber", href: "/layanan/shock-absorber" },
  { label: "Ball Joint & Tie Rod", href: "/layanan/ball-joint-tie-rod" },
  { label: "Bearing Roda", href: "/layanan/bearing-roda" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t-4 border-brand-orange bg-brand-blue text-white">
      <Container className="py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-block rounded-lg focus-visible:outline-2 focus-visible:outline-brand-orange"
            >
              <Image
                src="/images/brand/logo-horizontal-dark.png"
                alt="Bless Auto"
                width={1322}
                height={369}
                className="h-10 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-blue-100">
              Bengkel spesialis kaki-kaki, kemudi, dan suspensi mobil di
              Mojosongo, Jebres, Surakarta. Diagnosa transparan, pengerjaan
              presisi, dan bergaransi.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-orange">
              <span
                className="h-0.5 w-6 rounded-full bg-brand-orange"
                aria-hidden="true"
              />
              {siteConfig.taglinePrimary}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Navigasi Cepat
            </h3>
            <span
              className="mt-2 block h-0.5 w-8 rounded-full bg-brand-orange"
              aria-hidden="true"
            />
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-blue-100 transition-colors hover:text-brand-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Layanan Populer
            </h3>
            <span
              className="mt-2 block h-0.5 w-8 rounded-full bg-brand-orange"
              aria-hidden="true"
            />
            <ul className="mt-4 space-y-2.5">
              {popularServices.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-sm text-blue-100 transition-colors hover:text-brand-orange"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Kontak & Lokasi
            </h3>
            <span
              className="mt-2 block h-0.5 w-8 rounded-full bg-brand-orange"
              aria-hidden="true"
            />
            <ul className="mt-4 space-y-3.5 text-sm text-blue-100">
              <li>
                <a
                  href={siteConfig.maps.directUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-2.5 leading-relaxed transition-colors hover:text-white"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-orange/15 text-brand-orange transition-colors group-hover:bg-brand-orange group-hover:text-white">
                    <MapPin
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                  </span>
                  <span>{siteConfig.address.full}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-orange/15 text-brand-orange">
                  <Clock
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                </span>
                <div className="space-y-1">
                  {siteConfig.hours.map((entry) => (
                    <p key={entry.days}>
                      <span className="font-medium text-white">
                        {entry.days}:
                      </span>{" "}
                      {entry.time}
                    </p>
                  ))}
                </div>
              </li>
              <li>
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 font-medium transition-colors hover:text-white"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-orange/15 text-brand-orange transition-colors group-hover:bg-brand-orange group-hover:text-white">
                    <Phone
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                  </span>
                  <span>{siteConfig.contact.phoneDisplay} (WhatsApp)</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-orange/15 text-brand-orange transition-colors group-hover:bg-brand-orange group-hover:text-white">
                    <Instagram
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                  </span>
                  <span>@blessauto.solo</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10 bg-brand-blue-dark/60">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-xs text-blue-200 sm:flex-row">
          <p>
            © {currentYear} {siteConfig.brandName} — Bengkel Spesialis Kaki-Kaki
            Mobil Surakarta. All rights reserved.
          </p>
          <p className="font-medium text-brand-orange">
            {siteConfig.taglineSecondary}
          </p>
        </Container>
      </div>
    </footer>
  );
}
