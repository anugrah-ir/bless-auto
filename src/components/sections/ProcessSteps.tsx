import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/data/content";

export function ProcessSteps() {
  return (
    <section className="border-y border-brand-orange/15 bg-brand-orange-tint/55 py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Standar Pelayanan"
          title="Proses Pengerjaan Transparan dalam 4 Langkah"
          subtitle="Setiap mobil yang masuk ke Bless Auto melewati tahapan diagnosa dan kontrol kualitas yang jelas agar Anda tahu persis apa yang dikerjakan."
          align="center"
        />

        <div className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Connecting hairline on desktop */}
          <div
            className="pointer-events-none absolute top-11 right-12 left-12 hidden h-[3px] bg-brand-orange/45 lg:block"
            aria-hidden="true"
          />

          {processSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.06} className="relative">
              <div className="flex h-full flex-col rounded-2xl border border-border-subtle border-t-4 border-t-brand-orange bg-white p-6 shadow-xs">
                <span className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-orange font-display text-sm font-extrabold text-white shadow-sm shadow-brand-orange/25">
                  {step.number}
                </span>
                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-brand-blue">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
