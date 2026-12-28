import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCatalog } from "@/components/sections/ServiceCatalog";
import { SymptomChecker } from "@/components/sections/SymptomChecker";
import { PromoBanner } from "@/components/sections/PromoBanner";

export const metadata: Metadata = {
  title: "Layanan Servis Kaki-Kaki Mobil",
  description:
    "Katalog lengkap layanan bengkel kaki-kaki mobil Bless Auto Surakarta: racksteer EPS, engine mounting, shock absorber, ball joint, tie rod, stabilizer, bushing, bearing roda, rem, dan inspeksi.",
};

export default function LayananPage() {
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
              { label: "Layanan" },
            ]}
          />
          <div className="mt-5 max-w-3xl">
            <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-brand-blue sm:text-4xl lg:text-5xl">
              Layanan Servis Kaki-Kaki & Kemudi Mobil
            </h1>
            <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
              Pilih kategori layanan di bawah untuk melihat cakupan pengerjaan
              kami, mulai dari perbaikan komponen kemudi hingga inspeksi
              menyeluruh di Mojosongo, Surakarta.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-surface-white py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Katalog Layanan"
            title="9 Layanan Spesialis Bless Auto"
            subtitle="7 layanan inti kaki-kaki dan kemudi ditambah 2 layanan pendukung pengereman serta inspeksi menyeluruh."
          />
          <div className="mt-8">
            <ServiceCatalog />
          </div>
        </Container>
      </section>

      <SymptomChecker />
      <PromoBanner />
    </>
  );
}
