import { Container } from "@/components/ui/Container";
import { PillarIcon } from "@/components/ui/ServiceIcon";
import { valuePillars } from "@/data/content";

export function TrustBar() {
  return (
    <section
      aria-label="Keunggulan Bless Auto"
      className="border-b-4 border-brand-orange bg-brand-blue text-white"
    >
      <Container className="py-8 sm:py-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/15">
          {valuePillars.map((pillar) => (
            <div
              key={pillar.title}
              className="flex items-start gap-4 lg:px-6 lg:first:pl-0 lg:last:pr-0"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-orange text-white shadow-md shadow-brand-orange/25">
                <PillarIcon name={pillar.iconName} className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-white">
                  {pillar.title}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-blue-100">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
