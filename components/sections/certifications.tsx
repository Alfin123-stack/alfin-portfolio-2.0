"use client";

import { useState } from "react";
import { AnimatePresence} from "framer-motion";
import { certifications } from "@/content/certifications";
import { useRef } from "react";
import { SectionHeader } from "@/components/ui/section-header";
import { batchReveal } from "@/components/motion/batch";
import { useAnim } from "@/components/motion/use-anim";
import { Lightbox } from "@/components/ui/lightbox";
import { CertificateCard } from "@/components/sections/certificate-card";

export function Certifications() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const grid = useRef<HTMLDivElement>(null);

  useAnim(grid, () => {
    if (!grid.current) return;
    batchReveal(Array.from(grid.current.querySelectorAll("[data-cert]")), { y: 70, scale: 0.94 });
  });

  return (
    <section id="certifications" className="px-5 pb-24 sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-page">
        <SectionHeader
          no="04"
          label="certificates"
          title="Credentials I've earned"
          lead="Independent courses and certifications outside a specific role. Click any certificate to view it full-size."
        />

        <div ref={grid} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <div key={cert.title} data-cert data-gsap className="h-full">
              <CertificateCard cert={cert} onOpen={() => setOpenIndex(i)} layoutId={`cert-image-${i}`} />
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox
            src={certifications[openIndex].image}
            alt={certifications[openIndex].title}
            layoutId={`cert-image-${openIndex}`}
            onClose={() => setOpenIndex(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
