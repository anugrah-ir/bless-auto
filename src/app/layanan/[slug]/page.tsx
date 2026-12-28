import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  MessageCircle,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonVariants } from "@/components/ui/Button";
import { ServiceCard } from "@/components/sections/ServiceCard";
import {
  getRelatedServices,
  getServiceBySlug,
  services,
} from "@/data/services";
import { buildServiceWhatsAppUrl } from "@/lib/whatsapp";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Layanan Tidak Ditemukan",
    };
  }

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    openGraph: {
      title: `${service.seoTitle} | Bless Auto Surakarta`,
      description: service.seoDescription,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = getRelatedServices(service.slug, 3);

  return (
    <>
      {/* Service Hero */}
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
              { label: "Layanan", href: "/layanan" },
              { label: service.shortName },
            ]}
          />

          <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-orange text-white shadow-sm">
                  <ServiceIcon name={service.iconName} className="h-6 w-6" />
                </span>
                <Badge tone={service.isCoreBannerService ? "solidOrange" : "blue"}>
                  {service.isCoreBannerService
                    ? "Layanan Utama"
                    : "Layanan Pendukung"}
                </Badge>
              </div>

              <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-brand-blue sm:text-4xl lg:text-5xl">
                {service.name}
              </h1>
              <p className="mt-2.5 font-display text-lg font-semibold text-brand-orange-text">
                {service.shortTagline}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
                {service.summary}
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-border-subtle border-t-4 border-t-brand-orange bg-white shadow-sm">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-subtle">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-display text-xs font-bold uppercase tracking-wider text-text-muted">
                        Estimasi Durasi
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-brand-blue sm:text-[15px]">
                        {service.estimatedDuration}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-start gap-3 border-t border-border-subtle pt-4">
                    <ShieldCheck
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-display text-xs font-bold uppercase tracking-wider text-text-muted">
                        Jaminan Kualitas
                      </p>
                      <p className="mt-0.5 text-sm text-text-secondary">
                        Estimasi transparan sebelum tindakan & dilengkapi garansi
                        pengerjaan.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <a
                      href={buildServiceWhatsAppUrl(service.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({
                        variant: "primary",
                        size: "md",
                        className: "w-full",
                      })}
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Booking Layanan Ini via WA
                    </a>
                    <Link
                      href="/#booking"
                      className={buttonVariants({
                        variant: "outline",
                        size: "sm",
                        className: "w-full",
                      })}
                    >
                      Atau Isi Form Reservasi
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Symptoms & Work Steps */}
      <section className="bg-surface-white py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-brand-orange/25 bg-brand-orange-tint/55 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-orange text-white">
                  <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="font-display text-xl font-bold text-brand-blue sm:text-2xl">
                  Tanda-Tanda Komponen Perlu Diservis
                </h2>
              </div>
              <ul className="mt-6 space-y-3.5">
                {service.symptoms.map((symptom) => (
                  <li
                    key={symptom}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-text-primary"
                  >
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-orange"
                      aria-hidden="true"
                    />
                    <span>{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-xs sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue-tint text-brand-blue">
                  <Wrench className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="font-display text-xl font-bold text-brand-blue sm:text-2xl">
                  Apa yang Kami Kerjakan
                </h2>
              </div>
              <ol className="mt-6 space-y-4">
                {service.workSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-blue font-display text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <p className="text-[15px] leading-relaxed text-text-secondary">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Benefits */}
          <div className="relative mt-10 overflow-hidden rounded-2xl border-l-4 border-l-brand-orange bg-brand-blue p-6 text-white sm:p-8 lg:p-10">
            <div
              className="pointer-events-none absolute top-0 right-0 h-20 w-20 bg-brand-orange/90"
              style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%)" }}
              aria-hidden="true"
            />
            <h2 className="relative font-display text-xl font-bold sm:text-2xl">
              Manfaat Setelah Servis di Bless Auto
            </h2>
            <div className="relative mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {service.benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-3 rounded-xl border border-white/15 bg-white/8 p-4"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-blue-50 sm:text-[15px]">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <Link
              href="/layanan"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue transition-colors hover:text-brand-orange-text"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Kembali ke Semua Layanan
            </Link>
          </div>
        </Container>
      </section>

      {/* Related Services */}
      <section className="border-t border-border-subtle bg-surface-muted py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Layanan Terkait"
            title="Perawatan Pendukung Lainnya"
            subtitle="Sering kali pemeriksaan komponen terkait membantu mencegah keausan berulang."
          />
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedServices.map((related) => (
              <ServiceCard key={related.slug} service={related} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
