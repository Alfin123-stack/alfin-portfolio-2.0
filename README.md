# Alfin — Developer Portfolio (v2)

Notebook & Chalkboard portfolio: graph-paper hero with hand-drawn doodles and a cut-out portrait, chalkboard "Selected Work" section, pinned carousel experience, FAQ, and a mint CTA card.

## Stack
Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 3 · Framer Motion · Gabarito (display) · Hanken Grotesk (body) · Fragment Mono (labels) · Gochi Hand (handwriting) — self-hosted via Fontsource

## Run
```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```
Set your real domain before deploying (used for Open Graph, sitemap, robots):
```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```
(see `.env.example`; on Vercel add it under Project Settings → Environment Variables)

## Where to edit
| What | File |
|---|---|
| Name, bio, hero copy, social links | `content/site.ts` |
| Projects (14) — `featured: true` shows on the home grid (keep 6) | `content/projects.ts` |
| Experience carousel | `content/experience.ts` |
| Certificates (lightbox) | `content/certifications.ts` |
| "What I do" cards | `content/expertise.ts` |
| FAQ (also emitted as FAQPage JSON-LD) | `content/faq.ts` |
| Colours / fonts / radius | `tailwind.config.ts`, `app/globals.css` |

## Routes
`/` · `/projects` (filter: all / internship / personal) · `/projects/[slug]` · `/sitemap.xml` · `/robots.txt` · `/opengraph-image`

## Assets
- `public/avatar-cutout-3.webp` — transparent portrait used in the hero. For the sharpest result replace it with a **higher-resolution** cut-out (≥ 1400 px tall, same filename).
- `public/avatar.webp` — portrait used in About.
- Project screenshots are WebP in `public/projects/` (16:10 works best).

## Animasi scroll (v2.1)

Stack: **GSAP** (ScrollTrigger, SplitText, Flip, MorphSVG) + **Lenis** smooth scroll + Framer Motion (hanya untuk UI: navbar pill, FAQ, lightbox).

- `lib/gsap.ts` – registrasi plugin; `lib/motion.ts` – media query & sinyal intro; `lib/lenis.ts` – kontrol scroll.
- `components/motion/` – SmoothScroll, Preloader, CursorRing, ScrollProgress, ScrollText, ClipReveal, Marquee, Magnetic, batch, useAnim.
- Hero pin + About "curtain", text-fill scrub, parallax, Experience horizontal pinned (desktop; mobile = scroll-snap), Flip filter di /projects, morph wave di CTA.
- `prefers-reduced-motion` → semua animasi dimatikan, konten tetap tampil.
- Matikan preloader: hapus `<Preloader />` di `app/layout.tsx`. Matikan smooth scroll: hapus `<SmoothScroll>` wrapper.


## Theme (Notebook & Chalkboard)

- Tokens are CSS variables (RGB triplets) in `app/globals.css`: `:root` = light "paper", `html[data-theme="dark"]` = chalkboard, `.on-dark` = dark sections inside either theme (board bg, chalk text, mint accent).
- Tailwind colors (`paper`, `ink`, `surface`, `line`, `muted`, `accent`, `accent-ink`, `board`, `chalk`, `mint`) read those variables, so a component only picks a semantic token and works in both themes. Inside `.on-dark`, `ink` = chalk and `paper` = board.
- Toggle (Light / Dark / System) lives in the footer (`components/theme-toggle.tsx`, `lib/theme.ts`); preference is stored in `localStorage["theme-pref"]` and applied before first paint by the inline boot script in `app/layout.tsx`.
- Hand-drawn doodles: `components/sections/hero.tsx` (drawn in via GSAP DrawSVG), `components/ui/doodle-icons.tsx`, footer wavy lines (MorphSVG on open paths).

## Project detail page

`app/projects/[slug]/page.tsx` + `components/project/*`: hero with quick facts, browser-frame mockup (tilt/scale scrub), story timeline (line draws on scroll), "How it works" stepper, feature cards, animated "Under the hood" diagram (packets travel between layers), tech stack grouped with a one-line role each (`content/tech-info.ts`), and a big "Next project" card.
Per-project story / flow / layers live in `content/project-extras.ts` (merged into `content/projects.ts`); edit that file to refine the copy.

## SEO

- **Set `NEXT_PUBLIC_SITE_URL`** (see `.env.example`) to the real domain — canonical URLs, sitemap, robots `host`, Open Graph images and JSON-LD all derive from it. A production build warns if it is still localhost. Optional: `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`.
- Titles/descriptions: `content/site.ts` (`seoTitle`, `seoDescription`, `focus`, `updated`) for the home page; `lib/seo.ts → pageMeta()` for every other page. Next.js merges `openGraph`/`twitter` shallowly, so each page restates them there. Titles stay under ~60 chars, descriptions under 160.
- Share images: `app/opengraph-image.tsx` (home) and `app/projects/[slug]/opengraph-image.tsx` (one per project) — notebook style, Gabarito/Fragment Mono embedded via `lib/og-fonts.ts`.
- Structured data (`components/json-ld.tsx`): home = `ProfilePage` → `Person` + `WebSite` + `FAQPage`; `/projects` = `CollectionPage` + `ItemList`; project pages = `BreadcrumbList` + `SoftwareApplication` (+ source code). Validate with Google's Rich Results Test / Schema Markup Validator after deploy. Google restricts FAQ rich results to certain sites, so expect no FAQ snippet — the markup is harmless.
- `app/sitemap.ts` uses a real `lastmod` (`site.updated` — bump it when you change content); `app/robots.ts` blocks indexing on non-production Vercel deployments; `app/manifest.ts` provides the web manifest.
- After deploy: add the property in Google Search Console, submit `/sitemap.xml`, inspect the home URL, and check link previews in the LinkedIn Post Inspector / Facebook Sharing Debugger.

## Responsive notes

- Hero is height-aware (`min(27vw, 44svh)`), has a dedicated landscape-phone layout (`short:` screen = `max-height: 520px` landscape), moves the side note below `lg`, and shows the hand-drawn doodles from `xl` up inside an 1800px wrapper.
- Touch devices (`pointer: coarse`) get ≥44px hit areas on small text links via the `.tap` utility (invisible `::after`), without changing the layout.
- The pinned Experience carousel only pins on ≥1024px wide AND ≥560px tall windows; otherwise it falls back to native scroll-snap.

### Performance note
Experience section pin uses `pinType: "transform"` — avoids `position: fixed` toggling that caused CLS ≈ 2.0 (now 0).

## Code structure

```
hooks/                 Reusable logic (each used in 2+ places)
  use-media-query      useMediaQuery / useMotionOk / useFinePointer (useSyncExternalStore)
  use-event-listener   window / document / element / ref listener, handler kept in a ref
  use-lock-scroll      freeze native + Lenis scroll (lightbox)
  use-scroll-spy       active section id for the navbar
  use-flip-filter      GSAP Flip animation for the project filter
  use-pinned-carousel  pinned horizontal carousel (desktop) / scroll-snap (mobile)
lib/theme.ts           useTheme (resolved) + useThemePref (saved choice)
lib/structured-data.ts JSON-LD builders for project pages
components/
  ui/                  Presentational primitives: ButtonLink, IconButton/IconLink, SectionHeader/SectionTitle,
                       FilterTabs, TagList, CarouselControls, Lightbox, TechIcon, AnimatedStat, doodle icons
  sections/            Home-page sections + their cards (Hero, About, Expertise, Experience, Certifications…)
  layout/              Navbar, SiteFooter (+ footer/ cta, links, waves), ThemeToggle, CopyEmail
  project/             Case-study blocks: ProjectHero, QuickFacts, ProjectSection, FeatureGrid, Timeline, Stepper…
  motion/              GSAP/Lenis infrastructure: useAnim, Reveal, ScrollText, Magnetic, Marquee…
  seo/                 JsonLd
```

Rules of thumb used: extract a hook only when the same stateful logic appears 2+ times; no barrel files;
hooks never wrap a single `useState`; GSAP hooks (`data-*` attributes, `[data-gsap]`) are part of each
component's contract and must be kept when restyling.

### Device showcase
`components/project/device-showcase.tsx` shows the desktop screenshot in a browser frame and, when a project has
`mobileShots` (in `content/projects.ts`), phone frames: overlapping the frame on md+, stacked under it on mobile.
To add phone shots to another project: put 2 screenshots (~390×844) in `public/projects/` and add `mobileShots`.
