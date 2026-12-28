import { Star, Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section className="bg-surface-muted py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Kata Pelanggan"
          title="Dipercaya Pemilik Mobil di Surakarta & Sekitarnya"
          subtitle="Pengalaman nyata dari pelanggan yang mempercayakan kenyamanan dan keamanan kaki-kaki mobil mereka kepada Bless Auto."
          align="center"
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-12">
          {testimonials.map((review, index) => (
            <Reveal key={review.id} delay={index * 0.06} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-border-subtle border-t-[3px] border-t-brand-orange bg-white p-6 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-brand-orange"
                    aria-label={`Penilaian ${review.rating} dari 5 bintang`}
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-brand-orange text-brand-orange"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote
                    className="h-5 w-5 text-brand-orange/35"
                    aria-hidden="true"
                  />
                </div>

                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-text-secondary">
                  “{review.quote}”
                </blockquote>

                <div className="mt-6 flex items-end justify-between gap-3 border-t border-border-subtle pt-4">
                  <div>
                    <p className="font-display text-sm font-bold text-brand-blue">
                      {review.name}
                    </p>
                    <p className="text-xs text-text-muted">{review.carModel}</p>
                  </div>
                  <Badge tone="orange" className="text-[11px]">
                    {review.serviceTag}
                  </Badge>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
