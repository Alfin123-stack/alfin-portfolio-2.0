"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import type { Certification } from "@/content/certifications";

/** Certificate thumbnail; `layoutId` lets the Lightbox morph from it. */
export function CertificateCard({
  cert,
  onOpen,
  layoutId,
}: {
  cert: Certification;
  onOpen: () => void;
  layoutId: string;
}) {
  return (
    <article className="h-full rounded-2xl bg-surface p-2.5">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View ${cert.title} certificate full-size`}
        className="group relative block aspect-[1.45/1] w-full overflow-hidden rounded-xl bg-paper"
      >
        <motion.div layoutId={layoutId} className="absolute inset-0">
          <Image
            src={cert.image}
            alt={cert.title}
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </motion.div>
        <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-accent text-accent-ink opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          <Expand size={14} aria-hidden />
        </span>
      </button>
      <div className="px-2 pb-2 pt-4">
        <h3 className="text-[15px] font-semibold leading-snug tracking-tight">{cert.title}</h3>
        <p className="mt-1 text-xs text-muted">
          {cert.issuer} · {cert.date}
        </p>
      </div>
    </article>
  );
}
