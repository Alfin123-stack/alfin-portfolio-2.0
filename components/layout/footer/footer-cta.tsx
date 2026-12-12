import { Mail } from "lucide-react";
import { site } from "@/content/site";
import { CopyEmail } from "@/components/layout/copy-email";
import { ScrollText } from "@/components/motion/scroll-text";
import { ButtonLink } from "@/components/ui/button-link";
import { CvDownload } from "@/components/ui/cv-download";
import { WAVE_A1, WAVE_B1 } from "@/components/layout/footer/waves";

/** "Have an idea worth shipping?" card. `[data-cta]` / `[data-wave-*]` are animated by SiteFooter. */
export function FooterCta() {
  return (
    <div
      data-cta
      className="relative overflow-hidden rounded-3xl bg-accent px-6 pb-44 pt-20 text-center text-accent-ink sm:pb-52 sm:pt-28"
    >
      <svg
        aria-hidden
        viewBox="0 0 1200 400"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] w-full overflow-visible"
      >
        <g fill="none" className="stroke-accent-ink" strokeWidth="3.2" strokeLinecap="round">
          <path data-wave-a d={WAVE_A1} vectorEffect="non-scaling-stroke" />
          <path data-wave-b d={WAVE_B1} vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-6 right-6 hidden -rotate-[5deg] font-hand text-3xl sm:block"
      >
        let&apos;s talk →
      </span>

      <p className="eyebrow relative mb-4 !text-accent-ink/70">04 / contact</p>
      <ScrollText as="h2" mode="words" className="section-title relative mx-auto max-w-2xl sm:text-6xl">
        Have an idea worth shipping?
      </ScrollText>
      <p className="relative mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-accent-ink/70">
        Open to full-time roles, internships, freelance projects, or just trading ideas about what you&apos;re
        building.
      </p>
      <div className="relative mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
        <ButtonLink
          href={site.social.email}
          icon={<Mail size={15} aria-hidden />}
          className="!bg-accent-ink !text-accent"
        >
          Send an Email
        </ButtonLink>
        <CvDownload variant="links" />
      </div>
      <div className="relative mt-5">
        <CopyEmail />
      </div>
    </div>
  );
}
