export const site = {
  name: "Muhammad Alfin Alfarizi",
  shortName: "Alfin",
  role: "Fullstack Developer",
  /** What I specialise in — used in titles, hero copy and structured data. */
  focus: "AI-powered web apps",
  /** <title> of the home page (≈55 chars so it is not truncated in search results). */
  seoTitle: "Muhammad Alfin Alfarizi — AI-Powered Fullstack Developer",
  /** Meta description of the home page (≤160 chars). */
  seoDescription:
    "Fullstack developer from Jambi, Indonesia building AI-powered web apps with Next.js, React, Node.js and Gemini — from the interface to the API and database.",
  keywords: [
    "Fullstack Developer",
    "AI-powered web apps",
    "Next.js developer",
    "React developer",
    "Node.js",
    "Gemini API",
    "Supabase",
    "Portfolio",
    "Jambi",
    "Indonesia",
  ],
  locale: "en_US",
  /** Bump when you edit the site: feeds sitemap lastmod and ProfilePage.dateModified. */
  updated: "2026-11-24",
  launched: "2026-11-24",
  tagline:
    "I build AI-powered web apps end to end — from React interfaces down to the APIs, databases and models behind them.",
  heroIntro:
    "Hi, I'm Alfin, a fullstack developer from Jambi, Indonesia. I build AI-powered web apps end to end — from React interfaces to the APIs, databases and AI models behind them.",
  heroSide: "Open to full-time roles, internships and freelance collaborations. Let's build something useful together.",
  location: "Jambi, Indonesia",
  avatar: "/avatar-3.webp",
  avatarCutout: "/avatar-cutout-3.webp",
  aboutHeading: "From code reviews to full-stack products — how I learned to build",
  // NOTE: edit these freely — this is the only place the bio lives.
  bioParagraphs: [
    "I'm a fullstack developer focused on AI-powered web apps, with strong expertise in React.js, Next.js, and Node.js, backed by a solid foundation in database management with MongoDB and PostgreSQL.",
    "I build web applications that are scalable, high-performance, and mobile-first, using modern tooling like Tailwind CSS — and I wire in AI (such as the Gemini API) where it genuinely helps users, from the interface all the way down to the REST API behind it.",
    "I graduated in Informatics Engineering from Dinamika Bangsa University in 2026 (GPA 3.99), and I work as an Academy Code Reviewer and Discussion Squad member at Dicoding Indonesia.",
  ],
  availability: "Open to full-time roles, internships & freelance projects",
  /** CV files in /public. To update a CV, just replace the file (keep the name) or change the url. */
  resumes: [
    { lang: "EN", label: "English", url: "/cv-alfin-en.pdf", filename: "CV-Muhammad-Alfin-Alfarizi-EN.pdf" },
    { lang: "ID", label: "Bahasa Indonesia", url: "/cv-alfin-id.pdf", filename: "CV-Muhammad-Alfin-Alfarizi-ID.pdf" },
  ],
  presentationUrl: "/presentation.pdf",
  social: {
    github: "https://github.com/Alfin123-stack",
    linkedin: "https://www.linkedin.com/in/muhammadalfinalfarizi",
    instagram: "https://www.instagram.com/mhmdalfinalfrzii/",
    email: "mailto:alfinkarin789@gmail.com",
  },
};

/** Ordered social / contact links (footer icons, JSON-LD `sameAs`). */
export const socialLinks = [
  { label: "GitHub", href: site.social.github },
  { label: "LinkedIn", href: site.social.linkedin },
  { label: "Instagram", href: site.social.instagram },
  { label: "Email", href: site.social.email },
] as const;

/** Canonical origin, no trailing slash. Set NEXT_PUBLIC_SITE_URL to your real domain in production. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
export const isLocalSiteUrl = /localhost|127\.0\.0\.1/.test(siteUrl);
