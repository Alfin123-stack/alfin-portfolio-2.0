import Image from "next/image";
import { Presentation } from "lucide-react";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { certifications } from "@/content/certifications";
import { AnimatedStat } from "@/components/ui/animated-stat";
import { Reveal } from "@/components/motion/reveal";
import { ScrollText } from "@/components/motion/scroll-text";
import { SectionTitle } from "@/components/ui/section-header";
import { ButtonLink } from "@/components/ui/button-link";
import { CvDownload } from "@/components/ui/cv-download";
import { ClipReveal } from "@/components/motion/clip-reveal";

const stats = [
  { label: "Projects built", value: `${projects.length}` },
  { label: "Certifications", value: `${certifications.length}` },
  { label: "Core framework", value: "Next.js" },
];

export function About() {
  const [first, ...rest] = site.bioParagraphs;

  return (
    <section
      id="about"
      className="relative z-10 rounded-t-section bg-paper px-5 py-24 shadow-[0_-40px_80px_-40px_rgba(22,27,58,0.25)] sm:px-8 sm:py-32"
    >
      <div className="mx-auto grid max-w-page gap-12 md:grid-cols-2 md:gap-16">
        <div className="md:pr-10">
          <SectionTitle no="01" label="about" title={site.aboutHeading} mode="fill" className="max-w-md" />
          <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
            <CvDownload />
            <ButtonLink
              href={site.presentationUrl}
              variant="outline"
              icon={<Presentation size={15} aria-hidden />}
            >
              View Presentation
            </ButtonLink>
          </Reveal>
        </div>

        <div>
          <ClipReveal className="aspect-[5/4] w-full rounded-3xl bg-surface">
            <Image
              src={site.avatar}
              alt={site.name}
              fill
              sizes="(min-width: 768px) 600px, 100vw"
              className="object-cover object-[50%_22%]"
            />
          </ClipReveal>

          <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-muted">
            <ScrollText as="p" mode="fill" start="top 88%" end="bottom 62%">
              {first}
            </ScrollText>
            {rest.map((p, i) => (
              <ScrollText key={i} as="p" mode="lines">
                {p}
              </ScrollText>
            ))}
          </div>

          <Reveal as="dl" stagger={0.12} className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="order-1">
                  <AnimatedStat value={s.value} />
                </dd>
                <dt className="mt-1 text-xs text-muted">{s.label}</dt>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
