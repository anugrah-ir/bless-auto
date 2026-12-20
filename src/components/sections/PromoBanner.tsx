import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { buttonVariants } from "@/components/ui/Button";
import { siteConfig } from "@/data/site-config";

export function PromoBanner() {
  return (
    <section className="bg-surface-white py-12 sm:py-16">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-brand-blue px-6 py-10 text-white shadow-xl shadow-brand-blue/12 sm:px-10 sm:py-14 lg:px-14">
          {/* Controlled diagonal orange accent echoing the reference banner */}
          <div
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[36%] bg-brand-orange md:block"
            style={{ clipPath: "polygon(22% 0, 100% 0, 100% 100%, 0 100%)" }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2 bg-brand-orange md:hidden"
            aria-hidden="true"
          />

          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center md:gap-10">
            <div className="max-w-xl">
              <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
                Jadwal Pengecekan
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
                {siteConfig.taglineSecondary}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-blue-100 sm:text-base">
                Jangan tunggu kerusakan kaki-kaki merembet ke ban dan komponen
                kemudi lainnya. Jadwalkan pengecekan mobil Anda di Bless Auto
                Surakarta hari ini.
              </p>
            </div>

            <div className="relative z-10 shrink-0">
              <Link
                href="/#booking"
                className={buttonVariants({
                  variant: "secondary",
                  size: "lg",
                  className:
                    "bg-white text-brand-blue hover:bg-brand-blue-tint shadow-md",
                })}
              >
                Jadwalkan Cek Kaki-Kaki
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
