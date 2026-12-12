import Link from "next/link";
import { ArrowUpRight, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { site, socialLinks } from "@/content/site";
import { featuredProjects } from "@/content/projects";
import { IconLink } from "@/components/ui/icon-button";

const nav = [
  { label: "Home", href: "/#top" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Certifications", href: "/#certifications" },
];

const socialIcons = { GitHub: Github, LinkedIn: Linkedin, Instagram, Email: Mail } as const;

/** Navigate / Featured work / Resources / Stay connected columns (`[data-col]` is animated by SiteFooter). */
export function FooterLinks() {
  return (
    <div className="mt-20 grid grid-cols-2 gap-10 lg:grid-cols-4">
      <div data-col data-gsap>
        <h3 className="text-sm font-semibold">Navigate</h3>
        <ul className="mt-5 space-y-4 text-sm text-ink/60">
          {nav.map((l) => (
            <li key={l.label}>
              <Link href={l.href} className="tap inline-block transition-colors hover:text-ink">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div data-col data-gsap>
        <h3 className="text-sm font-semibold">Featured work</h3>
        <ul className="mt-5 space-y-4 text-sm text-ink/60">
          {featuredProjects.slice(0, 5).map((p) => (
            <li key={p.slug}>
              <Link
                href={`/projects/${p.slug}`}
                className="tap inline-block transition-colors hover:text-ink"
              >
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div data-col data-gsap>
        <h3 className="text-sm font-semibold">Resources</h3>
        <ul className="mt-5 space-y-4 text-sm text-ink/60">
          {site.resumes.map((r) => (
            <li key={r.lang}>
              <a
                href={r.url}
                download={r.filename}
                className="tap inline-block transition-colors hover:text-ink"
              >
                CV · {r.label} (PDF)
              </a>
            </li>
          ))}
          <li>
            <a
              href={site.presentationUrl}
              target="_blank"
              rel="noreferrer"
              className="tap inline-block transition-colors hover:text-ink"
            >
              Presentation (PDF)
            </a>
          </li>
          <li>
            <a
              href={site.social.github}
              target="_blank"
              rel="noreferrer"
              className="tap inline-flex items-center gap-1 transition-colors hover:text-ink"
            >
              All repositories <ArrowUpRight size={12} aria-hidden />
            </a>
          </li>
        </ul>
      </div>
      <div data-col data-gsap>
        <h3 className="text-sm font-semibold">Stay connected</h3>
        <ul className="mt-5 flex flex-wrap gap-3">
          {socialLinks.map(({ href, label }) => {
            const Icon = socialIcons[label as keyof typeof socialIcons];
            return (
              <li key={label}>
                <IconLink href={href} label={label}>
                  <Icon size={16} />
                </IconLink>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
