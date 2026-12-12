"use client";

import { createPortal } from "react-dom";
import Image from "next/image";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useEventListener } from "@/hooks/use-event-listener";
import { IconButton } from "@/components/ui/icon-button";
import { useLockScroll } from "@/hooks/use-lock-scroll";

/**
 * Full-size certificate viewer. The image shares a `layoutId` with its grid
 * thumbnail so Framer Motion morphs the thumbnail into this view. Drag
 * vertically (or press Esc / click the backdrop) to dismiss.
 */
export function Lightbox({
  src,
  alt,
  layoutId,
  onClose,
}: {
  src: string;
  alt: string;
  layoutId: string;
  onClose: () => void;
}) {
  useEventListener("keydown", (e) => (e as KeyboardEvent).key === "Escape" && onClose(), document);
  useLockScroll();

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="on-dark fixed inset-0 z-[100] flex items-center justify-center bg-board/85 p-6 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.7 }}
        transition={{ delay: 0.1, duration: 0.2 }}
        className="absolute right-5 top-5"
      >
        <IconButton label="Close" variant="solid" onClick={onClose}>
          <X size={18} />
        </IconButton>
      </motion.div>

      <motion.div
        layoutId={layoutId}
        onClick={(e) => e.stopPropagation()}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={0.65}
        onDragEnd={(_, info) => {
          if (Math.abs(info.offset.y) > 120 || Math.abs(info.velocity.y) > 500) onClose();
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="relative max-h-[85vh] w-full max-w-3xl cursor-grab overflow-hidden rounded-2xl bg-paper active:cursor-grabbing"
      >
        <Image
          src={src}
          alt={alt}
          width={1400}
          height={1000}
          sizes="90vw"
          priority
          className="h-auto max-h-[85vh] w-full object-contain"
        />
      </motion.div>
    </motion.div>,
    document.body
  );
}
