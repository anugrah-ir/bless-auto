import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "outlineLight"
  | "ghost";

export type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-orange text-white hover:bg-brand-orange-dark shadow-sm shadow-brand-orange/20 active:scale-[0.99]",
  secondary:
    "bg-brand-blue text-white hover:bg-brand-blue-dark shadow-sm shadow-brand-blue/15 active:scale-[0.99]",
  outline:
    "border border-brand-blue bg-white text-brand-blue hover:bg-brand-blue-tint",
  outlineLight:
    "border border-white/35 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm",
  ghost:
    "bg-transparent text-brand-blue hover:bg-brand-blue-tint",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm rounded-lg gap-1.5",
  md: "px-5 py-2.5 text-[15px] rounded-xl gap-2",
  lg: "px-6 py-3.5 text-[15px] sm:text-base rounded-xl gap-2.5",
};

export function buttonVariants({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(
    "inline-flex items-center justify-center font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange disabled:pointer-events-none disabled:opacity-60 cursor-pointer",
    variantClasses[variant],
    sizeClasses[size],
    className
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
}
