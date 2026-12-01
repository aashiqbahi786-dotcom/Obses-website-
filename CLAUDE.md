# Jiniax official website — instructions for Claude

Marketing website of **Jiniax** (AI app builder; formerly the working name "Obsess"). Domain: jiniax.com. Static site: Astro + TypeScript + Tailwind + MDX. Hosting target: Cloudflare Pages (deploy only after founder approval).

## How to work with the founder
- Founder does not code. Reply in **short Hinglish**, one topic at a time, recommend one option.
- **Plan first**: sitemap, page outlines, design tokens → founder approves → then build. See `docs/SITE_PLAN.md`.
- No deploy, purchase or account connection without approval. No secrets in the repo.
- Update `docs/PROGRESS.md` and `docs/DECISIONS.md` after every work session; commit and push.

## Brand
- Brand: **Jiniax** (lowercase wordmark "jiniax", mark = J holding a spark, same as the product). Name, domain, email, social links and logo live **only** in `src/config/site.ts`.

## Truth rules (strict)
- No number (users, speed, savings, competitor prices) without a source. Our own numbers only from the "Benchmarks" list in the prompt/`docs/SITE_PLAN.md`, always with date, sample size, method, and the words "internal eval".
- Anything marked **Coming soon** must be labelled "Coming soon" everywhere (founder 2026-11-20: all features currently shown as available; site is pre-launch noindex).
- Targets are not results: the Graph Engine 25% / 50% figures are shown only as "internal targets, not measured, not guaranteed" until a Graph ON/OFF benchmark exists.
- No fake testimonials, customer logos, "trusted by", user counts or reviews.
- Competitor facts only from official pages, fetched at build time, with date + link. Unverifiable → "—", never guess.

## Stack and design (locked)
- Astro + TS, static output, Tailwind, MDX, content collections. Lucide icons (inline SVG), self-hosted fonts (Inter via Fontsource). Minimal JS.
- **Same design system as the product** ("Lamp", platform `apps/web/src/index.css`): Paper #F7F4EE, Ink #1B1820, Lamp gold #F5B841 (primary actions only — never text on paper), Ember deep #B4380E (links), Night #0E0D12 (dark panels), Sage/Chilli for ok/error. Bricolage Grotesque (display) + Inter (text). Radius 12/18/22. Lucide 1.75 stroke. Light+dark follow system + toggle, no flash, WCAG AA. Mobile-first, 16px gutter, no horizontal scroll. One H1 per page, visible focus, accessible names on icon-only controls.

## SEO + AEO on every page
- Own URL, title ≤ 60, description ≤ 155, canonical, OG/Twitter (generated OG image).
- JSON-LD: Organization (with logo) + WebSite + WebPage (dateModified) on every page, SoftwareApplication with offers, FAQPage where FAQ exists, BreadcrumbList on inner pages.
- Answer-first 40–60 word intro; H2s as real questions; comparison data as HTML tables.
- sitemap.xml, robots.txt (allow search + AI answer crawlers), llms.txt, llms-full.txt, helpful 404.
- Lighthouse mobile target ≥ 95 (report real scores).

## Git
- Work on the branch given by the session; commit and push.
