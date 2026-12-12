import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Magnetic } from "../motion/magnetic";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  /** Icon rendered before / after the label. */
  icon?: ReactNode;
  iconPosition?: "start" | "end";
  /** Browser downloads the file instead of navigating. */
  download?: boolean;
  "aria-label"?: string;
  /** Pulls toward the cursor on desktop (default on). */
  magnetic?: boolean;
  className?: string;
};

/**
 * Pill call-to-action link. http(s) links open in a new tab with a safe `rel`;
 * `mailto:` and relative links stay in the same tab.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon,
  iconPosition = "start",
  download,
  "aria-label": ariaLabel,
  magnetic = true,
  className,
}: Props) {
  const external = href.startsWith("http");
  const link = (
    <a
      href={href}
      download={download}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={cn(
        variant === "primary" ? "btn-primary" : "btn-outline text-ink hover:bg-ink hover:text-paper",
        className,
      )}
    >
      {iconPosition === "start" && icon}
      {children}
      {iconPosition === "end" && icon}
    </a>
  );
  return magnetic ? <Magnetic>{link}</Magnetic> : link;
}
