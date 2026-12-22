# Decisions (website)

- Separate repo from the Obsess platform repo (2026-11-20).
- Stack locked: Astro + TypeScript, static, Tailwind, MDX, content collections, Lucide, self-hosted Inter. Hosting target Cloudflare Pages (deploy only after approval).
- Design: white / near-black / blue; light+dark (system + toggle); mobile-first.
- SEO + AEO on every page: answer-first block, question H2s, JSON-LD, llms.txt, AI crawlers allowed.
- Brand name/domain/email/logo only in `src/config/site.ts` (name not final).
- Truth rules: no unsourced numbers, "Coming soon" labelled, no fake social proof, competitor facts sourced + dated or "—".
- Process: plan first → founder approval → build.
- Pages: Home, Product, 20 features (9 coming soon), 10 use cases, Why Obsess, Compare (+6), Benchmarks, Pricing (planned, labelled), About, Contact, Invite, Privacy, Terms.
- Site plan approved by founder (2026-11-20).
- Added `/features` and `/use-cases` index pages so breadcrumbs have a real parent page.
- Astro 5 (not 7): stable, well-known API; upgrade later if needed.
- Placeholders until founder decides: domain `obsess.example` (reserved TLD), email `hello@obsess.example`.
- Invite form opens the visitor's email app until a form provider is chosen.
- Competitor cells stay "—" until verified from official pages (sites blocked from build environment on 2026-11-20).
- URLs without trailing slash (`/pricing`), built as `.html` files for Cloudflare Pages.

## 5 products (founder, 2026-11-20)
- Site is organised around **5 products**: Website builder, Web app builder, Mobile app builder (Android; iOS later), AI Agent builder, 3D scroll animation website builder.
- Product pages at top-level URLs: `/website-builder`, `/web-app-builder`, `/mobile-app-builder`, `/ai-agent-builder`, `/3d-website-builder`; hub at `/products`. Nav: Products · Features · Use cases · Compare · Pricing. `/product` is now "How it works".
- Old feature URLs 301-redirect to product pages (`public/_redirects` + Astro redirects).
- **Founder decision: all 5 products shown as available, not "Coming soon".** Risk raised by Claude: the platform repo (PROGRESS, 2026-11-20) shows Agent builder as a "Soon" placeholder and the 3D engine as "decided, not built". **Deploy gate:** before the site goes public, founder confirms both are live in the app; otherwise set `status: coming-soon` in `src/content/products.yaml` (one line each).
- Agent builder and 3D page content comes from the founder-locked specs in the platform repo's `DECISIONS.md` (no invented numbers).
- Other features (backends, custom domains, export, visual editor, Launchpad, APK/Play Store, Obsess AI for apps) stay "Coming soon".

## Go-live prep (founder, 2026-11-20)
- `main` created from the session branch; Cloudflare Pages production branch = `main`.
- Founder: 3D website builder (and all 5 products) stay "available" on the site; other details to be changed later by the founder.

## Competitor facts (2026-11-20)
- Filled only from text saved from official pages (`reports/competitors/`), with source + date per cell. "Mobile apps" claims are noted as "Android not named" where the page does not say Android.
- Evidence files are kept in the repo so every claim can be checked later.

## No "Coming soon" + launch & grow (founder, 2026-11-20)
- Founder: the website is built ahead of launch and will go public together with the product, so **every feature is shown as available** (no "Coming soon" anywhere). The `status` field and badge remain in code in case a feature must be flagged later.
- **Pre-launch switch:** `site.prelaunch = true` in `src/config/site.ts` → every page `noindex` and robots.txt `Disallow: /`. Set to `false` on launch day together with the real domain. (Claude's recommendation, since the workers.dev URL is already public.)
- Added: Launchpad (showcase, reviews and feedback, early users for MVP testing), Free ads promotion (promotion coupon on paid plans), Smart code graph feature page; home sections "How do I get my first users?" and "Why does Obsess use fewer tokens?"; USP #8.
- **No token-saving % on the site.** Founder asked for "70%"; the platform DECISIONS rule is "Graph ON/OFF savings numbers before any % is used anywhere", and no graph ON/OFF benchmark exists yet. The only measured cost number used is prompt caching −37% per task (internal A/B, 2026-11-18, 3 tasks per mode), on the Benchmarks page with its limits.
- Pricing shown as current (no "planned" banner). Paid plans: ad-free + promotion coupon; Pro+ custom domain; Launch/Scale Launchpad days + Android builds (from platform DECISIONS/ADS_LAUNCHPAD).
- Design: hero builder mockup, gradient icon tiles, dark "code graph" band.

## Temporary address protection (2026-11-20)
- Until the real domain is live: `X-Robots-Tag: noindex` on every response (appended to `dist/_headers` at build when `site.prelaunch`), plus the noindex meta. robots.txt **allows** crawling in pre-launch (a `Disallow` would hide the noindex from search engines).
- Canonical, sitemap, OG and JSON-LD URLs come only from `site.domain`; they switch to the real domain with that one change.

## Real domain (founder, 2026-12-01)
- Domain **jiniax.com** (bought on Cloudflare). `site.domain` set; canonical, sitemap, OG, JSON-LD and llms.txt now use it. `prelaunch` set to false.
- The temporary `obses-website.aashiqbahi786.workers.dev` address always gets `X-Robots-Tag: noindex` (host-specific rule in `_headers`), so only jiniax.com is indexed.
- Contact email is `hello@jiniax.com` (derived from the domain) — needs Cloudflare Email Routing set up by the founder.

## AI-generated images in Privacy and Terms (founder, 2026-12-01)
- Approved. Black Forest Labs line = option B ("use your own photos instead of AI images"). Switch to option A (`bflTraining = 'opt-out'` in `src/pages/privacy.astro`) only after the opt-out email to BFL has actually been sent.
- No statement about deleting stored images yet (policy not decided). Both pages stay "draft, to be reviewed by a lawyer".

## Brand name: Jiniax (founder, 2026-12-01)
- Brand renamed from the working name "Obsess" to **Jiniax** across the site (text, titles, OG images, favicon "J").
- URL changes with 301 redirects: `/why-obsess` → `/why-jiniax`, `/features/obsess-ai-for-apps` → `/features/jiniax-ai-for-apps`.
- `wrangler.jsonc` now declares `jiniax.com` and `www.jiniax.com` as Worker custom domains, so Workers Builds attaches them on deploy.

## Pre-launch again + SEO/AEO/GEO layer (founder, 2026-12-01)
- `prelaunch: true` restored (noindex) until the product launch — founder approved after the audit.
- Added for search and AI engines: WebPage node per page with `dateModified` (from `site.contentUpdated`), visible "Updated" date, Organization logo (`/logo.png`, generated), SoftwareApplication `offers` (USD 0–59, from /pricing), `og:locale`, hreflang en/x-default, sitemap `lastmod`, llms.txt "Last updated". Validator now requires WebPage, Organization logo and offers.

## Guides + HTML sitemap (founder, 2026-12-01)
- 10 English guides at `/guides/<slug>` (founder: English only, no Hinglish) with steps, question H2s, FAQ, Article JSON-LD and related products. Content uses only facts already on product/feature pages.
- HTML sitemap at `/sitemap`; XML sitemap stays at `/sitemap-index.xml` (64 URLs, built automatically).
- Nav adds "Guides"; desktop nav now shows from 1024px (menu button below that) so labels never wrap.

## Homepage redesign in the product's design system (founder, 2026-12-01)
- Founder did not like the previous UI. Site now uses the product's "Lamp" design system (tokens copied from the platform `apps/web/src/index.css`), Bricolage Grotesque + Inter, the J✦ mark and lowercase wordmark.
- Positioning: **Build → Launch → Grow** platform. Hero: "From idea to launch. From launch to growth." CTAs: Start building / Explore Launchpad. Tagline: "Say it. It's built."
- Home follows the founder's 15-section order (nav, hero, categories, App + Agent builders, Graph Engine, Smart Editing, SEO Engine, Launchpad, Showcase + Idea Review, Feedback + Community, Ads, workflow + ecosystem, pricing, final CTA, footer); FAQ added before the final CTA for AEO.
- New feature pages: Smart Editing, SEO Engine. Launchpad: basics (showcase, launch, idea review, early feedback) are **free**; Launch/Scale add a "Launchpad spotlight" (7/14 days) — wording to confirm with founder. Ads: complimentary ad credits on paid plans (not unlimited); extra promotion bought separately.
- Graph Engine targets (founder): up to 25% token reduction in early development, up to 50% in new-repository/large-project workflows — shown only as internal targets, not measured results.
- Product mock-ups on the home page are illustrative UI (aria-hidden), labelled "example" where they show feedback or collaboration text.

## Compare page upgrade (founder brief, 2026-12-01)
- Existing compare pages and routes kept; data model extended (not replaced): 27 criteria in 5 groups (`src/lib/compare.ts`), 5 labels (Available / Partially supported / Requires integration / Not supported / Coming soon) plus "Not verified".
- Competitors: existing six + **Bubble** (founder list). Facts re-checked 2026-12-01 from official pages (evidence in `reports/competitors/*/2026-12-01/`). Dora AI and Bubble could not be reached → all "Not verified". Absence is never marked "Not supported" without proof.
- Newly verified competitor strengths are shown honestly (e.g. Lovable: Google Search Console integration, SEO/AEO tools, ad campaigns via Google/YouTube/Facebook; Replit: feedback widget; v0: community gallery; Emergent: AI Agent Builder).
- `/compare`: founder headline + supporting message, research byline and checked date, competitor selector, category filters, full matrix, "More than an AI builder" (A–F with Free / All plans / Paid plans tags), "Build with confidence" (8 answers from real policies), 9 natural-language FAQs, CTAs to existing pages. Article (author = Jiniax, dateModified = checked date) + FAQPage schema.
- Not done on purpose: "Neo4j Graph Engine" wording (the engine currently runs in memory; Neo4j is optional in the platform plan) — called "Jiniax Graph Engine". Product schema not added (no reviews/ratings to support it; SoftwareApplication with offers is used instead).

## Payment gateways (founder, 2026-12-01)
- **Razorpay first** (India, INR, UPI), then **Paddle** (USD worldwide, Merchant of Record). Indian customers pay in INR; others in USD.
- **Refund policy: full refund within 14 days of any payment, cancel any time** (Paddle rejects under 14 days or "all sales final").
- Added for gateway review: `/refund-policy`, `/delivery-policy`; Terms and Privacy rewritten as final (no "draft" label), Terms name Paddle.com as Merchant of Record for USD orders; footer and contact show business details from `site.legal`. Lawyer review still recommended.
- Readiness check: `npm run check:payments` lists missing founder details (business name/type, address, phone, Grievance Officer, INR prices).

## Pricing page = app's locked pricing (founder, 2026-12-01)
- Source of truth: platform `packages/shared/src/catalog.ts` / "Jiniax pricing: the full setup (LOCKED 2026-12-01)". Website data in `src/lib/pricing.ts` (Free; Pro ladder 20–3,000 credits, $5–$705; yearly "2 months free"; ₹ at 92.05; top-ups; credit types; level features).
- `/pricing` rebuilt as "Plans & credits" with Monthly/Yearly and $ USD/₹ India toggles (remembered per device), credit dropdown (default 100 · $25), features by selected price, extra credits, credit types, FAQ, legal links. Upgrade/Buy link to app.jiniax.com.
- New SEO page `/credits` ("How Jiniax credits work") with Article + FAQPage schema.
- Policy paths changed to the app's exact links: `/refund`, `/delivery`.
- Old plans (Starter/Launch/Scale, $9–$59, "complimentary ad credits") removed everywhere; promotion = "promotion wallet" on Pro from $25; custom domain, APK/AAB and Search Console from $25.
- Founder (2026-12-01): **Free plan does not include Launchpad.** Launchpad is on Pro: 7 days on the $5 plan, 30 days from $25. All "free Launchpad" and "free ad credit" wording removed.

## App links (founder, 2026-12-01)
- The platform is at **https://app.jiniax.com** (`site.appUrl`). Every "Start building" CTA, the header "Log in", the footer "Open Jiniax app", Free "Get started" and Pro "Upgrade" (`/#/plans`) link there. The old `/invite` mailto page stays reachable but is no longer linked from CTAs. SoftwareApplication schema has `installUrl`; llms.txt lists the app URL.

## No invite step (founder, 2026-12-01)
- Signup is open: every CTA lands directly on app.jiniax.com. The `/invite` page and every "invite-only Alpha" mention were removed; `/invite` 301-redirects to https://app.jiniax.com (`public/_redirects`). Product pages say "Available now".

## Privacy: Spotlight section (founder, 2026-12-12)
- Approved. `/privacy` has a "Spotlight (small cards from other makers)" section (anchor `#spotlight`) describing topic matching from chat (fixed word lists, no AI model, chat not stored for Spotlight), the Account opt-out, per-card daily counts (max 3 views a day per person), totals-only for makers and automatic checks. The "draft" label stays removed (payment-gateway review needs final pages); no table of contents exists on the page.

## Gateway-review policy pages (founder brief, 2026-12-12) — pending founder approval, not committed
- Rewrote /privacy, /terms, /refund, /delivery, /contact and /pricing from the founder's fact list; "draft, to be reviewed by a lawyer" label restored on the four policy pages; tables of contents on long pages; AI-images and Spotlight sections kept verbatim.
- Placeholders live in `site.legal` and render as visible `[NAME]` markers until filled (`npm run check:payments` lists them): BUSINESS_NAME, ADDRESS, PHONE, SUPPORT_HOURS, GRIEVANCE_OFFICER, RETENTION_DAYS, REFUND_USED_MAX, REPLY_HOURS. Pre-filled: refund window 14 days (earlier decision), city Kolkata, effective date 12 Dec 2026.
- New credit facts applied site-wide (supersede the 2026-12-01 pricing text): top-up credits valid 1 year (not "never expire"); free monthly grant is a "Google Search Console credit" (not "Connector").
- Pricing: ₹ shown next to $ always, "GST as applicable", "What is a credit?" note (about 8–11 credits for a small website, estimate), Refund/Delivery links by the buttons, "Coming soon" only on the AI Agent Builder row.
- Terms no longer names a payment processor (facts say "our second payment gateway"); add the merchant-of-record sentence if Paddle is used.
- Footer of every page links Privacy, Terms, Refund and Cancellation, Delivery, Contact.

## Confirmed business details (founder, 2026-12-12) — pending approval, not committed
- Jiniax is a **brand name**, not a registered company. Operated by an individual / sole proprietor, Kolkata, West Bengal, India. Phone +91 8515065571, hello@jiniax.com, Mon–Fri 10 AM–6 PM. Used on Contact, Terms, Privacy, Refund, Delivery, Grievance and the footer from one config (`site.legal`).
- NOT confirmed and left as visible `[PLACEHOLDER]`s (never guessed): proprietor's legal name, full registered address, grievance officer's name, data-erasure days, missing-plan reply hours.
- Refund policy: digital credits are non-refundable once added or used; exceptions: where the law requires, failed task due to our error (credits returned), charged but not delivered / charged twice. The earlier "refund within N days if less than X% used" window was removed to match this. Paddle's review requires a refund period of at least 14 days — revisit if Paddle is added.
- New page /grievance (footer-linked) — remove if not wanted.

## /refund rewritten with Sparks (founder, 2026-12-13) — pending approval, not committed
- /refund now: "How Sparks work" box + table (Daily, Plan, Top-up, Free monthly grants), order of use, India prices (Starter ₹499 / Pro ₹2,499 / Business ₹4,999 + GST; top-ups 20/50/100/200 Sparks), plans are a one-time 30-day pass (no auto-renew, nothing to cancel), full refund within 7 days of payment only if none of that purchase's Sparks were used (failed task: Sparks returned), refund = full amount incl. GST, request in app (Account → Billing history → Request refund) or by email. Draft label and footer links kept.
- No "Coming soon" anywhere on the site, llms.txt included (checked by `npm run check:payments`).
- CONFLICT, not yet changed: the rest of the site still says "credits", monthly/yearly Pro ladder in $ and ₹, "subscriptions renew automatically" (Terms) — these disagree with the Sparks / one-time pass model.

## Founder answers to the launch audit (2026-12-13) — applied, NOT deployed
Source: product repo locked decisions. Everything below is implemented on the working branch only; `main` (live) is untouched.
- **Billing/refund = model (a):** paid plans are one-time 30-day passes; no auto-renew, no subscription, nothing to cancel. Full refund within 7 days if none of that purchase's Sparks were used (any plan or top-up, repeat too); self-serve in the app (Account → Billing history → Request refund). After 7 days or once any Spark is used: no self-serve refund; statutory and duplicate/failed-payment cases via support. Failed task (our error) returns its Sparks automatically.
- **India first, rupees only:** Free ₹0; Starter ₹499; Pro ₹2,499; Business ₹4,999 (30 days); top-ups 20/50/100/200 Sparks for ₹499/₹1,249/₹2,499/₹4,999. Sparks last 2 months (plan), 12 months (top-up), free daily Sparks that day. No USD, no Paddle, no $ ladder.
- **Word is "Sparks"** everywhere (never "credits"); `/credits` → `/sparks` (301), `/features/credit-estimate-…` → `/features/spark-estimate-…`.
- **New pages:** /pricing-policy, /data-deletion, /cookies, /product-disclosure (footer-linked, with /grievance, /contact).
- **Launch Pad:** free listing for every user; boost + collaborations only on Pro (7 days + 1/month) and Business (14 days + 2/month). No "promotion wallet": Spotlight views (Starter 1,000 / Pro 3,000 / Business 6,000 a month).
- **Agent Builder** described as available: create from one line, business knowledge, test chat, go live on paid plans as a chat widget, lead capture + owner email alerts, customer auto-reply only after approval; templates Lead capture and Customer support; no integrations promised.
- **Data deletion (30 days restorable, then erased)** published from the built product; backups: no number of days published.
- **Grievance:** acknowledged within 48 hours, resolved within one month; reference number in the reply; hello@jiniax.com (subject "Grievance"); designation "Proprietor and Grievance Officer".
- **Support reply:** 24 working hours (Mon–Fri, 10:00–18:00 IST). RETENTION_DAYS = 30.
- Each policy page shows only its own "Last updated" date (2026-12-13). Draft label kept until the lawyer review.
- **Filled by founder 2026-12-13:** address "Village and PO Ghoshpur, PS Khanakul, Khanakul, West Bengal 712613" (district not given); grievance officer Vinay Goswami (designation shown only as "Grievance Officer", since the proprietor is Maidul Mallick); GST not registered (registration pending, no GSTIN shown); invoices kept 1 year (CA to confirm; wording "for tax and accounting reasons", not "as GST law requires"); cookie page published without exact cookie names (unverified).
- **Open, not blocking the placeholder check:** district on the address; officer's real designation; CA confirmation of the invoice retention period; cookie/storage names; lawyer review before the draft label is removed.

## Small legal edits (founder delegated, 2026-12-14) — branch only, not deployed
- Source: an AI-generated "review" the founder pasted (NOT a lawyer). Applied only the low-risk points: **18+ only** (parental-consent option removed), **consumer's right to complain where they live** next to the Kolkata courts clause, **open-source note** in Terms ownership, **invoice retention 1 → 6 years** (CA to confirm).
- Grievance timeline stays **48 hours / one month** (verified: E-Commerce Rules 2020, rule 4(5)). The stricter 24 hours / 15 days (IT Rules 2021) is sent to the lawyer as a question (brief Q19) because we should only promise what we can do.
- Draft label stays until a real advocate reviews. New lawyer questions 19–22 in `docs/LAWYER_BRIEF.md`.

## Founder instructions 2026-12-14 (branch only, not deployed, not merged)
- **Pending, do not ask again until the founder answers:** grievance officer's designation, gateway KYC list, CA (invoice retention, GST), lawyer review, Supabase backup period. Unknown values show as visible placeholders (`[GRIEVANCE_DESIGNATION]`); nothing is guessed. The backup page says only "expire on their own rotation schedule" (no number).
- **Grievance email stays `hello@jiniax.com`.**
- **`/cookies`:** exact browser-storage list supplied by the founder from the app (sign-in session, settings, hidden cards, AI agent test chat). The app sets no cookies and has no analytics or ad trackers. The website keeps one item, `theme`.
- **Spotlight is opt-in for makers:** a product is shown only when its maker fills in the Spotlight form. Added to `/privacy` and the Spotlight feature page.
- "Draft, to be reviewed by a lawyer" label and `noindex` stay.
- District = Hooghly (founder, 2026-12-14).

## Five "best of 2027" SEO guides (founder approved 2026-12-14) — branch only
- Pages: `/guides/best-vibe-coding-platform-2027`, `best-app-builder-for-non-coders-2027`, `best-animated-website-builder-2027`, `best-ai-agent-builder-for-non-coders-2027`, `best-app-building-platform-2027` (in `src/content/guides.yaml`).
- Rules: criteria checklist + comparison table; competitor cells only from the sourced `compare.yaml` data (checked 2026-12-01), "—" when unverified; Dora AI and Bubble left out of tables (unreachable); the page says it is written by Jiniax and never ranks Jiniax first; no unsourced numbers. Site stays noindex until launch day.

## Email changed (founder, 2026-12-14)
- All contact, support and grievance email is now `support@jiniax.com` (was hello@). Founder wrote "support@jinix.com"; used the owned domain jiniax.com. Single source: `src/config/site.ts`.

## KYC phone on /contact only (founder, 2026-12-14/15)
- Payment gateway asked for the legal name, email or phone from KYC to appear on the site. Name already on Contact, Terms, Privacy, Refund. Added the proprietor mobile (KYC number) **only on /contact**, which is now `noindex` and left out of the sitemap; the line has `data-nosnippet`. Personal gmail NOT added. Not in schema, llms.txt or other pagegggs.
- Note: noindex keeps Google from listing the page; it is not security. Anyone with the link can still read it is.
