# Jay Vasani — Bento Portfolio

> A bento grid-style personal portfolio designed to eliminate unnecessary scrolling and let the work speak at a glance. Built with Next.js, Framer Motion, and GSAP.

**Live →** [Portfolio](https://jayvasani.vercel.app/) &nbsp;|&nbsp; **Designer →** [Jay Vasani](https://www.linkedin.com/in/thejayvasani/)

---

## Why Bento?

Traditional portfolio sites force visitors to scroll through long, sequential layouts before they can understand who you are. This portfolio flips that — a **bento grid layout** puts everything on screen at once: identity, skills, case studies, and contact — no hunting required.

The result is better UX for the people actually hiring: they spend less time scrolling and more time understanding the work.

---

## Case Studies

The portfolio features four in-depth case studies:

| Project | Type | Description |
|---|---|---|
| **IRCTC Rail Connect** | Mobile App Redesign | End-to-end redesign of India's national rail booking app, focused on reducing friction in the booking flow |
| **AuraPass** | iOS App | Digitizes physical cards (loyalty, membership, ID) into Apple Wallet — UX flow from onboarding to wallet integration |
| **Printable** | Web + Mobile | Design-to-print SaaS product, covering both web dashboard and companion mobile app experiences |
| _(4th project)_ | — | — |

Each case study covers problem framing, research, ideation, design decisions, and final outcomes.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 |
| Animations | [Framer Motion 12](https://www.framer.com/motion/) + [GSAP 3](https://greensock.com/gsap/) |
| Smooth Scroll | [Lenis 1.3](https://lenis.darkroom.engineering/) |
| Analytics | Vercel Analytics + Speed Insights |
| SEO | next-sitemap |
| Performance | @next/bundle-analyzer |
| Deployment | [Vercel](https://vercel.com) |

---

## Project Structure

```
bento-portfolio/
├── public/               # Static assets, OG images, favicons
├── src/
│   ├── app/              # Next.js App Router — layouts, pages, metadata
│   ├── components/       # Bento grid cells and UI components
│   ├── data/             # Project data, case study content (projects.ts etc.)
│   ├── lib/              # Utility functions, helpers
│   └── styles/           # Global CSS, Tailwind config
├── next.config.ts        # Next.js config (compression, image domains, etc.)
├── next-sitemap.config.js
├── tailwind.config.ts
├── tsconfig.json
└── .prettierrc
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm / yarn / pnpm / bun

### Installation

```bash
# Clone the repo
git clone https://github.com/thejayvasani/bento-portfolio.git
cd bento-portfolio

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view in the browser. The page hot-reloads as you edit.

### Production Build

```bash
npm run build
npm run start
```

The `postbuild` script automatically generates `sitemap.xml` via `next-sitemap`.

### Linting

```bash
npm run lint
```

---

## Performance

The portfolio is optimized for fast load times and high Core Web Vitals scores:

- **`next/image`** — automatic WebP conversion, lazy loading, and CLS prevention
- **`next/font`** — self-hosted fonts with zero FOUT
- **Static Generation (SSG)** — all pages pre-rendered at build time
- **Bundle Analysis** — run `ANALYZE=true npm run build` to inspect bundle size
- **Lenis** — native smooth scroll without hurting INP
- **Framer Motion `useReducedMotion`** — respects OS-level motion preferences
- **Vercel Edge CDN** — global asset delivery on deploy

Target Lighthouse scores: **95+ Performance · 100 SEO · 100 Accessibility · 100 Best Practices**

---

## SEO

- Auto-generated `sitemap.xml` via `next-sitemap` on every build
- Open Graph + Twitter Card meta tags on all pages
- Semantic HTML structure (`<main>`, `<section>`, `<article>`, `<nav>`)
- `robots.txt` included
- Canonical URLs set per page

---

## Deployment

The fastest path is Vercel — it's where this project is designed to live:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/thejayvasani/bento-portfolio)

Or deploy manually:

```bash
npm install -g vercel
vercel --prod
```

After deploying, update `next-sitemap.config.js` with your live domain:

```js
// next-sitemap.config.js
module.exports = {
  siteUrl: 'https://your-domain.com',
  generateRobotsTxt: true,
}
```

---

## Adding a New Case Study

1. Add project data to `src/data/projects.ts`
2. Drop project assets into `public/projects/your-project-name/`
3. Create the case study page at `src/app/work/your-project-name/page.tsx`
4. Add a bento cell in the grid component pointing to the new route
5. Run `npm run build` — sitemap updates automatically

---

## Design System

| Token | Value |
|---|---|
| Font (labels/body) | Geist |
| Layout | CSS Grid — bento cells with `col-span` / `row-span` |
| Motion | Framer Motion for component-level, GSAP for scroll-triggered |
| Scroll | Lenis smooth scroll |
| Theme | Defined via CSS custom properties in `globals.css` |

---

## About the Designer

**Jay Vasani** — UX & Product Designer based in Surat, India. 2+ years designing SaaS products and mobile apps. NN/g UX certified. Computer Engineering background.

Previously at GBJ Buzz, ByteUprise, FalconX, and Design Pickle.

Specializes in product design, mobile UX, motion design, and brand/graphic design.

→ [Portfolio](https://jayvasani.vercel.app/) &nbsp;·&nbsp; [LinkedIn](https://linkedin.com/in/thejayvasani) &nbsp;·&nbsp; [Dribbble](https://dribbble.com/thejayvasani)

---

## License

This project is personal and not open for reuse as a template. Feel free to explore the code for reference, but please don't directly clone it as your own portfolio.

---

*Designed & built by Jay Vasani · 2026*
