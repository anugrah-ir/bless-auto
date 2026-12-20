import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import type { ServiceItem } from "@/data/services";

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-border-subtle border-b-2 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-border-subtle hover:border-b-brand-orange hover:shadow-lg hover:shadow-brand-blue/5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-orange-tint text-brand-orange transition-colors duration-200 group-hover:bg-brand-orange group-hover:text-white">
          <ServiceIcon name={service.iconName} className="h-6 w-6" />
        </div>
        {service.isCoreBannerService ? (
          <Badge tone="blue" className="text-[11px]">
            Layanan Utama
          </Badge>
        ) : (
          <Badge tone="neutral" className="text-[11px]">
            Pendukung
          </Badge>
        )}
      </div>

      <h3 className="mt-5 font-display text-lg font-bold leading-snug text-brand-blue sm:text-xl">
        {service.name}
      </h3>
      <p className="mt-1.5 text-sm font-medium text-brand-orange-text">
        {service.shortTagline}
      </p>
      <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-text-secondary">
        {service.summary}
      </p>

      <div className="mt-auto pt-5">
        <Link
          href={`/layanan/${service.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue transition-colors group-hover:text-brand-orange-text"
        >
          Detail Layanan
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
