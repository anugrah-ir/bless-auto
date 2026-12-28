"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  ChevronRight,
  MessageCircle,
  Wrench,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonVariants } from "@/components/ui/Button";
import { symptoms } from "@/data/symptoms";
import { getServiceBySlug } from "@/data/services";
import { buildSymptomWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

export function SymptomChecker() {
  const [activeId, setActiveId] = useState<string>(symptoms[0].id);

  const activeSymptom =
    symptoms.find((item) => item.id === activeId) ?? symptoms[0];

  const relatedServices = activeSymptom.serviceSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((service) => service !== undefined);

  return (
    <section
      id="gejala"
      className="scroll-mt-20 bg-surface-muted py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="Diagnosa Awal"
          title="Kenali Gejala Kaki-Kaki Mobil Bermasalah"
          subtitle="Pilih keluhan yang sedang Anda rasakan saat berkendara untuk melihat kemungkinan penyebab dan layanan yang tepat."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-12 lg:gap-8">
          {/* Symptom selector buttons */}
          <div
            role="group"
            aria-label="Daftar gejala kaki-kaki mobil"
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {symptoms.map((symptom, index) => {
              const isActive = symptom.id === activeSymptom.id;
              return (
                <button
                  key={symptom.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveId(symptom.id)}
                  className={cn(
                    "group flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 sm:px-5 sm:py-4",
                    isActive
                      ? "border-brand-orange bg-brand-blue text-white shadow-md shadow-brand-blue/15 ring-2 ring-brand-orange/25"
                      : "border-border-subtle bg-white text-text-primary hover:border-brand-orange/60 hover:bg-brand-orange-tint/40"
                  )}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-display text-xs font-bold",
                        isActive
                          ? "bg-brand-orange text-white"
                          : "bg-brand-orange-tint text-brand-orange-text group-hover:bg-brand-orange group-hover:text-white"
                      )}
                    >
                      0{index + 1}
                    </span>
                    <span className="font-display text-sm font-semibold leading-snug sm:text-[15px]">
                      {symptom.shortLabel}
                    </span>
                  </div>
                  <ChevronRight
                    className={cn(
                      "h-4 w-4 shrink-0 transition-transform duration-200",
                      isActive
                        ? "translate-x-0.5 text-brand-orange"
                        : "text-text-muted group-hover:translate-x-0.5 group-hover:text-brand-orange"
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Active diagnosis panel */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-border-subtle border-t-4 border-t-brand-orange bg-white p-6 shadow-sm sm:p-8">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-xs">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Hasil Diagnosa Awal
                </div>

                <h3 className="mt-4 font-display text-xl font-bold leading-snug text-brand-blue sm:text-2xl">
                  {activeSymptom.title}
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-text-secondary sm:text-base">
                  {activeSymptom.description}
                </p>

                <div className="mt-6 rounded-xl border border-brand-orange/20 bg-brand-orange-tint/60 p-4 sm:p-5">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.12em] text-text-muted">
                    Kemungkinan Penyebab
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {activeSymptom.likelyCauses.map((cause) => (
                      <li
                        key={cause}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-text-primary sm:text-[15px]"
                      >
                        <span
                          className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-orange"
                          aria-hidden="true"
                        />
                        <span>{cause}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.12em] text-text-muted">
                    Layanan Terkait Bless Auto
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {relatedServices.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/layanan/${service.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-brand-blue/20 bg-brand-blue-tint/70 px-3.5 py-2 text-sm font-semibold text-brand-blue transition-colors hover:border-brand-orange hover:bg-brand-orange-tint hover:text-brand-orange-text"
                      >
                        <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                        {service.shortName}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-border-subtle pt-6">
                <a
                  href={buildSymptomWhatsAppUrl(activeSymptom.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({
                    variant: "primary",
                    size: "lg",
                    className: "w-full sm:w-auto",
                  })}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Konsultasikan Gejala Ini via WhatsApp
                </a>
                <p className="mt-2.5 text-xs text-text-muted">
                  *Diagnosa awal bersifat informatif. Pemeriksaan fisik di
                  bengkel memastikan komponen yang benar-benar perlu ditangani.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
