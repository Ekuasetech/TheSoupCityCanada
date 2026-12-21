# The Soup City Canada

Bilingual (EN/FR) website for a single Nigerian food vendor serving Ontario, Canada. It has a light and dark theme. Visitors browse the menu (dishes come from Biqbaq, and each one links to its Biqbaq page for ordering), request catering quotes, view the gallery and send messages.

The brand name and logo monogram live in `src/content/site.ts` (`name`, `monogram`); change them there and they update everywhere.

**Routes:** `/` · `/menu` · `/menu/[slug]` · `/catering` · `/gallery` · `/about` · `/contact`, each under `/en` and `/fr`.

**Stack:** Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · motion/react · next-intl · next-themes · React Hook Form + Zod.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000 → /en
```

To preview the menu before the Biqbaq API is connected, set `BIQBAQ_USE_FIXTURE=true` in `.env.local`. This setting only works in development. The page then shows sample dishes under a "Development preview" banner.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check |

## How it works

- **Languages:** `/en/...` and `/fr/...`. All interface text is in `messages/en.json` and `messages/fr.json`, which must keep the same keys. The locale comes from `next/root-params`, so pages stay statically prerendered.
- **Products (Biqbaq):** `src/lib/services/biqbaq.ts` fetches and caches the catalogue, revalidating every `BIQBAQ_REVALIDATE_SECONDS`. A failed request is never cached. `src/lib/services/biqbaq.mapping.ts` is the only file that converts Biqbaq's response into the site's product format. There is no cart or checkout: product links go to the exact Biqbaq URL, and only if it is HTTPS and on a host listed in `BIQBAQ_ALLOWED_HOSTS`.
- **Catering requests and contact form:** these run as server actions in `src/lib/actions/`. Each submission is validated with Zod, checked by a honeypot and a minimum fill time, and rate limited (Upstash Redis, or in memory if Redis isn't configured). It is then delivered by email through FormSubmit (`src/lib/services/formsubmit.ts`). Requests are never confirmed automatically.
- **Theme:** next-themes follows the system setting on the first visit and remembers the visitor's choice, with no flash on load.

## Before launch — content checklist

Nothing below has been invented. Supply real values; until then the site hides each item.

- [ ] **Biqbaq:** public products API URL, a sample JSON response and the image/product hostnames. Then finish `biqbaq.mapping.ts` (marked `TODO(biqbaq)`).
- [ ] **FormSubmit:** set `FORMSUBMIT_ENDPOINT`. Submit once and click the activation email, then switch to the random alias FormSubmit provides.
- [ ] **Logo:** a real logo file, if any (the current mark is the "SC" monogram in `src/components/ui/Logo.tsx`).
- [ ] **Photography:** food photos are in `public/images/food`, wired up in `src/content/images.ts` and `src/content/gallery.ts`. f4, f11 and f13 were left out because they carry another business's watermark or ad text.
- [ ] **Business details** in `src/content/site.ts`: email, phone, social profiles, chef name and portrait, certifications (e.g. food handler), and the Ontario cities served.
- [ ] **Testimonials:** genuine ones only, in `src/content/testimonials.ts`.
- [ ] **Catering offerings** in `src/content/catering.ts` (no prices are shown; quotes are given on request).
- [ ] **Brand copy:** review the About, Home and Catering wording in `messages/*.json`.
- [ ] **Domain:** set `NEXT_PUBLIC_SITE_URL`.
- [ ] **Vercel:** add the environment variables and, ideally, Upstash Redis for rate limiting.
