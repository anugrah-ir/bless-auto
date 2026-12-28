import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { BookingAndLocation } from "@/components/sections/BookingAndLocation";
import { siteConfig } from "@/data/site-config";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Kontak, Booking & Lokasi Bengkel",
  description:
    "Booking jadwal servis kaki-kaki mobil via WhatsApp dan lihat peta lokasi Bless Auto di Jl. Mr. Sartono, Mojosongo, Kec. Jebres, Kota Surakarta, Jawa Tengah 57127.",
};

export default function KontakPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b-2 border-brand-orange/40 bg-brand-blue-tint/45 py-12 sm:py-16">
        <div
          className="pointer-events-none absolute top-0 right-0 hidden h-28 w-28 bg-brand-orange/90 sm:block"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%)" }}
          aria-hidden="true"
        />
        <Container className="relative">
          <Breadcrumb
            items={[
              { label: "Beranda", href: "/" },
              { label: "Kontak" },
            ]}
          />
          <div className="mt-5 max-w-3xl">
            <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-brand-blue sm:text-4xl lg:text-5xl">
              Kontak, Booking & Lokasi Bengkel
            </h1>
            <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
              Jadwalkan kunjungan servis kaki-kaki Anda dengan mudah atau
              hubungi tim kami langsung untuk konsultasi awal.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-border-subtle border-t-[3px] border-t-brand-orange bg-white p-5 shadow-xs">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-orange text-white">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-3.5 font-display text-sm font-bold uppercase tracking-wider text-text-muted">
                Alamat Lengkap
              </h2>
              <p className="mt-1 text-sm leading-relaxed font-medium text-text-primary">
                {siteConfig.address.full}
              </p>
            </div>

            <div className="rounded-2xl border border-border-subtle border-t-[3px] border-t-brand-orange bg-white p-5 shadow-xs">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-orange-tint text-brand-orange">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-3.5 font-display text-sm font-bold uppercase tracking-wider text-text-muted">
                WhatsApp & Telepon
              </h2>
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-base font-bold text-brand-blue hover:text-brand-orange-text"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
              <p className="text-xs text-text-muted">
                Respons cepat selama jam operasional
              </p>
            </div>

            <div className="rounded-2xl border border-border-subtle border-t-[3px] border-t-brand-orange bg-white p-5 shadow-xs">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-orange-tint text-brand-orange">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-3.5 font-display text-sm font-bold uppercase tracking-wider text-text-muted">
                Jam Operasional
              </h2>
              <div className="mt-1 space-y-0.5 text-sm text-text-primary">
                {siteConfig.hours.map((entry) => (
                  <p key={entry.days}>
                    <span className="font-semibold">{entry.days}:</span>{" "}
                    {entry.time}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <BookingAndLocation />
    </>
  );
}
