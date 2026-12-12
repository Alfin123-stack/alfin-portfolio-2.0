import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "soft";
type Size = "sm" | "md";

const variants: Record<Variant, string> = {
  solid: "bg-ink text-paper transition-transform hover:scale-105",
  outline: "border border-ink/20 transition-colors hover:bg-ink hover:text-paper",
  soft: "bg-ink/10 transition-colors hover:bg-accent hover:text-accent-ink",
};
const sizes: Record<Size, string> = { sm: "h-10 w-10", md: "h-11 w-11" };

export function iconButtonClass(variant: Variant = "soft", size: Size = "md", className?: string) {
  return cn("grid place-items-center rounded-full", sizes[size], variants[variant], className);
}

type Props = { variant?: Variant; size?: Size; label: string; children: ReactNode };

/** Round icon-only <button>. `label` becomes the accessible name. */
export function IconButton({
  variant,
  size,
  label,
  className,
  children,
  ...rest
}: Props & Omit<ComponentPropsWithoutRef<"button">, "children" | "aria-label">) {
  return (
    <button type="button" aria-label={label} className={iconButtonClass(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}

/** Round icon-only link. External (http) links open in a new tab safely. */
export function IconLink({
  variant,
  size,
  label,
  href,
  className,
  children,
  ...rest
}: Props & { href: string } & Omit<ComponentPropsWithoutRef<"a">, "children" | "aria-label" | "href">) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={iconButtonClass(variant, size, className)}
      {...rest}
    >
      {children}
    </a>
  );
}
