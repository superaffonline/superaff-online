# superaff.online — Affiliate.ai marketing site

Next.js 14 (App Router) + TypeScript + Tailwind CSS. The three Google Stitch
pages (Home, Features, Pricing) were merged into a single editable project with
working navigation, a shared navbar/footer, and compiled Tailwind.

## Requirements

- Node.js 18.18+ (Node 20 LTS recommended)
- npm

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Available scripts

- `npm run dev` — start the dev server with hot reload
- `npm run build` — production build
- `npm run start` — serve the production build locally
- `npm run lint` — run ESLint

## Project structure

```
app/
  layout.tsx          Root layout: <html> shell, fonts, shared Navbar + Footer
  page.tsx            "/"          route -> renders HomePage
  features/page.tsx   "/features"  route -> renders FeaturesPage
  pricing/page.tsx    "/pricing"   route -> renders PricingPage
  globals.css         Tailwind directives + custom Stitch styles
components/
  Navbar.tsx          Shared top navigation (active link via usePathname)
  Footer.tsx          Shared footer
  pages/
    HomePage.tsx      Home page sections
    FeaturesPage.tsx  Features page sections
    PricingPage.tsx   Pricing page sections (billing toggle in React state)
tailwind.config.ts    Design tokens ported from Stitch (colors/spacing/fonts)
```

## How to edit safely

- **Design tokens** (colors, spacing, font sizes): `tailwind.config.ts`
- **Custom CSS** (glass-card, gradients, mesh background): `app/globals.css`
- **Page content / copy**: the matching file in `components/pages/`
- **Navbar / Footer**: edit once in `components/`, applies to every page
- **Add a new page**: create `app/<name>/page.tsx` and add the route to
  `NAV_LINKS` in `components/Navbar.tsx`

The Stitch design is preserved 1:1. The Tailwind config, the custom styles and
all markup classes are the same tokens Stitch generated.

## Notes

- The hero images point to Google's temporary `lh3.googleusercontent.com` CDN.
  Replace them with your own assets in `/public` for production (Stitch CDN
  links can expire).
- Icons use Google Material Symbols, loaded via a `<link>` in `app/layout.tsx`.

## Deploy to superaff.online

### Option A — Vercel (recommended, easiest)

1. Push this folder to a GitHub repo.
2. Import the repo at https://vercel.com/new (Vercel auto-detects Next.js).
3. In the Vercel project: Settings -> Domains -> add `superaff.online`.
4. Point your domain's DNS to Vercel:
   - `A` record `@` -> `76.76.21.21`
   - `CNAME` record `www` -> `cname.vercel-dns.com`
   (Vercel shows the exact values for your domain.)

### Option B — any Node host

```bash
npm run build
npm run start   # serves on port 3000 behind your reverse proxy
```
