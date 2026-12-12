import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Expertise } from "@/components/sections/expertise";
import { TechMarquee } from "@/components/sections/tech-marquee";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Certifications } from "@/components/sections/certifications";
import { DaysICode } from "@/components/sections/days-i-code";
import { Faq } from "@/components/sections/faq";
import { faqs } from "@/content/faq";
import { site, siteUrl, socialLinks } from "@/content/site";
import { JsonLd } from "@/components/seo/json-ld";

const PERSON_ID = `${siteUrl}/#person`;
const WEBSITE_ID = `${siteUrl}/#website`;

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteUrl}/#profile`,
    url: siteUrl,
    name: site.seoTitle,
    description: site.seoDescription,
    inLanguage: "en",
    dateCreated: site.launched,
    dateModified: site.updated,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: site.name,
      alternateName: ["Alfin", "Alfin Alfarizi", "Alfin123-stack"],
      jobTitle: site.role,
      description: site.tagline,
      url: siteUrl,
      image: `${siteUrl}${site.avatar}`,
      email: site.social.email.replace("mailto:", ""),
      address: { "@type": "PostalAddress", addressLocality: "Jambi", addressCountry: "ID" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Dinamika Bangsa University" },
      worksFor: { "@type": "Organization", name: "Dicoding Indonesia" },
      knowsAbout: [
        "AI-powered web applications",
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "Supabase",
        "PostgreSQL",
        "MongoDB",
        "Gemini API",
      ],
      sameAs: socialLinks.filter((l) => l.href.startsWith("http")).map((l) => l.href),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: siteUrl,
    name: `${site.name} — Portfolio`,
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Expertise />
      <TechMarquee />
      <Projects />
      <Experience />
      <Certifications />
      <DaysICode />
      <Faq />
      <JsonLd data={jsonLd} />
    </main>
  );
}
