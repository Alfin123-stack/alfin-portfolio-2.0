import type { Metadata, Viewport } from "next";
import "@fontsource-variable/gabarito";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource/fragment-mono";
import "@fontsource/gochi-hand";
import "./globals.css";
import { isLocalSiteUrl, site, siteUrl } from "@/content/site";
import { Navbar } from "@/components/layout/navbar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Preloader } from "@/components/motion/preloader";
import { CursorRing } from "@/components/motion/cursor-ring";
import { ScrollProgress } from "@/components/motion/scroll-progress";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.seoTitle, template: `%s | ${site.shortName}` },
  description: site.seoDescription,
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  keywords: site.keywords,
  category: "technology",
  alternates: { canonical: "/" },
  formatDetection: { email: false, address: false, telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: "/",
    title: site.seoTitle,
    description: site.seoDescription,
    siteName: site.name,
    locale: site.locale,
  },
  twitter: { card: "summary_large_image", title: site.seoTitle, description: site.seoDescription },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
};

if (process.env.NODE_ENV === "production" && isLocalSiteUrl) {
  console.warn(
    "\n[seo] NEXT_PUBLIC_SITE_URL is not set — canonical, sitemap and og:image will point to localhost. Set it to your real domain before deploying.\n"
  );
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBFAF5" },
    { media: "(prefers-color-scheme: dark)", color: "#1B2823" },
  ],
};

// Runs before first paint:
//  - `js`      → enables the pre-animation hidden states in globals.css
//  - `preload` → first visit this session (and motion allowed) → show intro
//  - failsafe  → if the animation runtime never boots, reveal everything
const bootScript = `(function(d){var e=d.documentElement;e.classList.add('js');try{var t=localStorage.getItem('theme-pref');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';e.dataset.theme=t}catch(_){}try{if(!sessionStorage.getItem('pl')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){e.classList.add('preload')}}catch(_){}setTimeout(function(){if(!e.classList.contains('anim-ready')){e.classList.add('anim-off');e.classList.remove('preload')}},5000)})(document)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <SmoothScroll>
          <Preloader />
          <CursorRing />
          <ScrollProgress />
          <Navbar />
          {children}
          <SiteFooter />
        </SmoothScroll>
      </body>
    </html>
  );
}
