import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { services } from "@/data/services";

export function ServicesGrid() {
  return (
    <section
      id="layanan"
      className="scroll-mt-20 bg-surface-white py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="Layanan Service Kami"
          title="Solusi Lengkap Kaki-Kaki & Kemudi Mobil"
          subtitle="Menangani perbaikan, rekondisi, hingga penggantian komponen kaki-kaki dengan standar presisi untuk berbagai merek mobil."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal
              key={service.slug}
              delay={Math.min(index * 0.04, 0.2)}
              className="h-full"
            >
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
