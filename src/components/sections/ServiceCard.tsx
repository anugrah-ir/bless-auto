import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import type { ServiceItem } from "@/data/services";

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="h-full">
      <Link
        href={`/layanan/${service.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle border-b-[3px] border-b-brand-orange bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-orange/10 focus-visible:-translate-y-1 focus-visible:shadow-lg focus-visible:shadow-brand-orange/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-subtle">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-blue-dark/45 via-transparent to-transparent"
            aria-hidden="true"
          />
          <div className="absolute top-3 right-3">
            {service.isCoreBannerService ? (
              <Badge
                tone="solidOrange"
                className="border border-white/25 text-[11px] shadow-sm"
              >
                Layanan Utama
              </Badge>
            ) : (
              <Badge
                tone="blue"
                className="border border-white/25 bg-brand-blue/90 text-[11px] text-white backdrop-blur-sm"
              >
                Pendukung
              </Badge>
            )}
          </div>
          <div className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-orange text-white shadow-md ring-2 ring-white/80">
            <ServiceIcon name={service.iconName} className="h-5 w-5" />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-lg font-bold leading-snug text-brand-blue sm:text-xl">
            {service.name}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-brand-orange-text">
            {service.shortTagline}
          </p>
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-text-secondary">
            {service.summary}
          </p>

          <div className="mt-auto pt-5">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue transition-colors group-hover:text-brand-orange-text">
              Detail Layanan
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-orange-tint text-brand-orange transition-colors group-hover:bg-brand-orange group-hover:text-white">
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
