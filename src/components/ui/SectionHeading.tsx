import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  inverted?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  inverted = false,
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "max-w-2xl",
        isCentered && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em]",
          inverted ? "text-amber-300" : "text-brand-orange-text"
        )}
      >
        <span
          className="h-[3px] w-8 rounded-full bg-brand-orange"
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
        {isCentered && (
          <span
            className="h-[3px] w-8 rounded-full bg-brand-orange"
            aria-hidden="true"
          />
        )}
      </p>
      <h2
        className={cn(
          "mt-3 font-display text-2xl font-bold leading-[1.2] tracking-tight sm:text-3xl lg:text-4xl",
          inverted ? "text-white" : "text-brand-blue"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-3.5 text-base leading-relaxed",
            inverted ? "text-blue-100" : "text-text-secondary"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
