"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/content/faq";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import { ScrollText } from "@/components/motion/scroll-text";
import { batchReveal } from "@/components/motion/batch";
import { useAnim } from "@/components/motion/use-anim";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const list = useRef<HTMLUListElement>(null);

  useAnim(list, () => {
    if (!list.current) return;
    batchReveal(Array.from(list.current.querySelectorAll(":scope > li")), {
      y: 40,
      scale: 1,
      stagger: 0.08,
    });
  });

  return (
    <section id="faq" className="px-5 pb-24 sm:px-8 sm:pb-32">
      <div className="mx-auto grid max-w-page gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <Reveal>
          <ScrollText as="h2" mode="words" className="section-title max-w-xs">
            Frequently Asked Questions
          </ScrollText>
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-muted">
            Some common questions, answered up front to save us both a round of emails.
          </p>
        </Reveal>

        <div>
          <ul ref={list} className="space-y-3">
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <li
                  key={item.q}
                  data-gsap
                  className={cn(
                    "rounded-xl border transition-colors duration-300",
                    isOpen ? "on-dark border-board bg-board text-ink" : "border-line"
                  )}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-button-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold"
                    >
                      {item.q}
                      <ChevronDown
                        size={18}
                        aria-hidden
                        className={cn("shrink-0 transition-transform duration-300", isOpen && "rotate-180")}
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${i}`}
                        role="region"
                        aria-labelledby={`faq-button-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-ink/70">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
