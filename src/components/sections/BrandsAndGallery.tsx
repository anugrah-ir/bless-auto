import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { galleryItems, supportedBrands } from "@/data/content";

export function BrandsAndGallery() {
  return (
    <section className="bg-surface-white py-16 sm:py-20 lg:py-24">
      <Container>
        {/* Part A: Supported Car Brands */}
        <div className="text-center">
          <SectionHeading
            eyebrow="Jangkauan Kendaraan"
            title="Menangani Berbagai Merek & Jenis Mobil"
            subtitle="Mulai dari mobil harian hingga SUV dan sedan premium—semua ditangani dengan prosedur kerja yang rapi."
            align="center"
          />

          <div className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {supportedBrands.map((brand) => (
              <span
                key={brand}
                className="rounded-full border border-border-subtle bg-surface-muted px-4 py-2 font-display text-xs font-semibold text-brand-blue sm:text-sm"
              >
                {brand}
              </span>
            ))}
          </div>
          <p className="mt-5 inline-block rounded-full border border-brand-orange/25 bg-brand-orange-tint px-4 py-1.5 text-sm font-semibold text-brand-orange-text">
            Semua Jenis MPV, SUV, Sedan & City Car
          </p>
        </div>

        {/* Part B: Workshop & Repair Gallery */}
        <div className="mt-16 border-t border-border-subtle pt-16 sm:mt-20 sm:pt-20">
          <SectionHeading
            eyebrow="Galeri Pengerjaan"
            title="Standar Kerapian & Ketelitian Bengkel Kami"
            subtitle="Dokumentasi area kerja dan penanganan komponen kaki-kaki di Bless Auto Surakarta."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {galleryItems.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.05} className="h-full">
                <figure className="h-full">
                  <Link
                    href={`/layanan/${item.serviceSlug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle border-b-[3px] border-b-brand-orange/80 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-b-brand-orange hover:shadow-lg hover:shadow-brand-blue/5 focus-visible:-translate-y-1 focus-visible:border-b-brand-orange focus-visible:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-subtle">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <figcaption className="flex flex-1 flex-col p-4">
                      <span
                        className="mb-2 block h-1 w-8 rounded-full bg-brand-orange"
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-sm font-bold text-brand-blue sm:text-[15px]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-text-secondary sm:text-[13px]">
                        {item.caption}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-semibold text-brand-blue transition-colors group-hover:text-brand-orange-text">
                        Lihat Layanan
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </figcaption>
                  </Link>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
