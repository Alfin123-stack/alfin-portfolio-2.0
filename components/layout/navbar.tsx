"use client";

import { useEffect, useState } from "react";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Home, Menu, X } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const links = [
  { id: "top", href: "/#top", label: "Home" },
  { id: "about", href: "/#about", label: "About" },
  { id: "work", href: "/#work", label: "Projects" },
  { id: "experience", href: "/#experience", label: "Experience" },
  { id: "contact", href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const spy = useScrollSpy(links.map((l) => l.id), isHome, "top");
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  // Hide on scroll down, reveal on scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (y < 240) setHidden(false);
    else if (y > prev + 4) setHidden(true);
    else if (y < prev - 4) setHidden(false);
  });

  useEffect(() => setOpen(false), [pathname]);

  const active = isHome ? spy : pathname.startsWith("/projects") ? "work" : "";

  return (
    <motion.div
      animate={{ y: hidden && !open ? -110 : 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <div className="pointer-events-auto relative">
        <nav
          aria-label="Main"
          className="on-dark flex items-center rounded-full bg-board/95 p-1.5 text-ink shadow-lg shadow-black/10 ring-1 ring-ink/10 backdrop-blur"
        >
          <ul className="hidden items-center md:flex">
            {links.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className={cn(
                      "tap relative flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[13px] font-medium transition-colors",
                      isActive ? "text-white" : "text-ink/70 hover:text-ink"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-[#2F55FF]"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      {link.id === "top" && <Home size={13} aria-hidden />}
                      {link.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile: compact pill */}
          <div className="flex items-center gap-5 pl-4 md:hidden">
            <Link href="/#top" className="tap text-sm font-semibold tracking-tight">
              {site.shortName}
            </Link>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="tap grid h-10 w-10 place-items-center rounded-full bg-ink/10"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="on-dark absolute right-0 top-full mt-2 w-60 rounded-3xl bg-board p-2 text-ink ring-1 ring-ink/10 md:hidden"
            >
              {links.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-2xl px-4 py-3.5 text-sm font-medium",
                      active === link.id ? "bg-[#2F55FF] text-white" : "text-ink/80"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
