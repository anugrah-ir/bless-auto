import { MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { buttonVariants } from "@/components/ui/Button";
import { faqItems } from "@/data/faq";
import { generateFaqSchema } from "@/lib/schema";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function FaqSection() {
  const faqSchema = generateFaqSchema(faqItems);

  return (
    <section className="bg-surface-white py-16 sm:py-20 lg:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Pertanyaan Umum"
                title="Yang Sering Ditanyakan Pelanggan"
                subtitle="Temukan jawaban singkat seputar pengecekan awal, durasi pengerjaan, garansi, hingga lokasi bengkel kami di Surakarta."
              />

              <div className="mt-8 rounded-2xl border border-brand-orange/30 border-l-4 border-l-brand-orange bg-brand-orange-tint/70 p-6">
                <p className="font-display text-base font-bold text-brand-blue">
                  Masih punya pertanyaan seputar mobil Anda?
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                  Ceritakan gejala yang dirasakan. Tim Bless Auto siap membantu
                  memberikan gambaran awal lewat WhatsApp.
                </p>
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({
                    variant: "primary",
                    size: "md",
                    className: "mt-4 w-full sm:w-auto",
                  })}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Tanya Langsung via WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Accordion items={faqItems} defaultOpenId={faqItems[0].id} />
          </div>
        </div>
      </Container>
    </section>
  );
}
