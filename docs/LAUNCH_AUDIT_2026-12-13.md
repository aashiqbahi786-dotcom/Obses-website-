# Jiniax launch and payment-gateway readiness audit — 2026-12-13

Status: **audit and plan only. Nothing was changed, committed or deployed for this audit.**
Inspected: the website repo (`Obses-website-`, local working copy incl. uncommitted changes, and `main` = what is live) and the product repo (`obsess-`, branch `ccr-56fc4363-vzmxhj`, latest docs and code, 2026-12-13).
Not verifiable from here: jiniax.com and app.jiniax.com (blocked in this environment), any live payment gateway, Supabase/Cloud Run settings.
This is a technical and product review, not legal advice. A lawyer should read the final policies.

---

## 0. The one decision that blocks everything: which refund and billing model is true?

Four different models exist right now:

| Source | Model |
|---|---|
| **Your brief of today** | Credit purchases non-refundable; subscriptions auto-renew until cancelled; no pro-rata; statutory exceptions only; no custom refund system |
| **Product (built, founder-locked 2026-12-12)** | Plans are a **one-time 30-day pass, no auto-renew**. **Full refund within 7 days of payment if none of that purchase's Sparks were used**, self-serve ("Request refund" in Billing history, refunds through the gateway at once). Invoices (PDF), GST line, terms checkbox at checkout |
| **Website `/refund` (your text of 2026-12-13, uncommitted)** | Same as the product (7 days, none used, one-time 30-day pass) |
| **Website `/terms`, `/pricing`, `/credits`, FAQ (live and uncommitted)** | "Subscriptions renew automatically", Pro monthly/yearly ladder in $ ($5–$705), "credits" |

A payment-gateway reviewer compares the website, the checkout and the policies. They cannot all be true. **Pick one model; then website and product must match it.**
Note: the product already contains a refund automation (built, tested). Your brief says "do not create a custom refund automation" — that is already built. Removing it is a product change, not a website change.

Also: Paddle (if chosen for international) rejects "no refund" policies and refund windows under 14 days. Razorpay and Cashfree (India) have no such stated rule in what I found.

---

## A. Already implemented correctly

**Website (uncommitted local copy unless noted)**
- Pages exist: `/privacy`, `/terms`, `/refund`, `/delivery`, `/contact`, `/grievance`, `/pricing`, `/credits`; all linked from the footer of every page (checked on 78 built pages).
- Consistent business facts on all six policy pages: brand Jiniax (not a company), sole proprietor, Kolkata, phone, hello@jiniax.com, hours Mon–Fri 10–6 (script-checked).
- No "Coming soon" anywhere; no lorem ipsum; no fake testimonials, ratings or user counts; competitor facts sourced and dated.
- INR and USD both visible on `/pricing`, "GST as applicable"; Terms, Privacy, Refund, Delivery have a table of contents where long; draft label on policy pages.
- Privacy: AI-images and Spotlight sections; providers list; 30-day reply to rights requests.
- Sitemap, robots, canonical, structured data; site is `noindex` until launch; temporary workers.dev address always `noindex`.

**Product**
- Checkout: shows Sparks, validity ("valid N months"), GST line and total, a required "I agree" checkbox with Terms/Privacy links (`BuySheet.tsx`).
- Payments: orders, history, invoice PDF per order, self-serve refund request, admin refund, webhook handling, Razorpay and Cashfree adapters, test provider.
- Account → Delete account (type DELETE): 30 days locked and restorable, then automatic erase; per-project delete; per-project code export (zip); GitHub and Google Search Console connections exist; Sparks naming throughout the UI.

---

## B. Missing requirements (from your brief)

| # | Missing | Where |
|---|---|---|
| B1 | **Data Deletion Policy** page | new `/data-deletion` (+ footer) |
| B2 | **Cookie Policy** page | new `/cookies` (+ footer) |
| B3 | **Pricing & Spark (credit) Policy** as a policy page | new `/pricing-policy` or a clearly titled section; content exists split across `/pricing`, `/credits`, `/refund` |
| B4 | **Product Disclosure** (AI errors, third-party services, user responsibility, licences, availability) | new `/product-disclosure` or section in Terms |
| B5 | **Export My Data** (whole account) | product: only per-project `export.zip` exists |
| B6 | **Manage Connected Integrations** screen in Account | product: connections exist in the API (GitHub, Search Console, backends); an Account-level list/disconnect screen not found |
| B7 | **Grievance acknowledgement within 48 hours + redressal within one month**, and complaint tracking | website `/grievance` says "reply within 30 days"; no ticket or tracking system exists |
| B8 | Non-refundable notice at checkout | only if the non-refundable model is chosen; product currently refundable |
| B9 | "Subscription management" screen | n/a if plans stay one-time passes |
| B10 | Last-updated vs effective date shown accurately | policy pages show both "Updated 1 December 2026" (site-wide date) and "Effective 12 December 2026" |

---

## C. Incorrect or contradictory disclosures

| # | Contradiction | Exact location |
|---|---|---|
| C1 | Refund and renewal models disagree (see section 0) | `/terms` ("Subscriptions renew automatically"), `/pricing` (monthly/yearly), `/refund` (one-time pass), product `PlansPage`/`BuySheet`, `docs/decisions/pricing.md` |
| C2 | **Plans and prices differ**: website Free + Pro ladder 20–3,000 credits, $5–$705, ₹ converted at 92.05; product India passes Starter ₹499 / Pro ₹2,499 / Business ₹4,999 (+GST once registered) and top-ups ₹499–₹4,999 | `/pricing`, `/credits`, home pricing block, FAQ, llms.txt vs app `PlansPage` |
| C3 | Word **"credits"** (23 website pages) vs **"Sparks"** (app everywhere; founder renamed on 2026-12-12 because a gateway may read "credits" as stored value). Only `/refund` uses Sparks | all website pages with "credits" |
| C4 | **Launchpad**: you told me the Free plan has no Launchpad; the product docs lock a **free listing for everyone**, with the boost (7/14 days) in paid plans | website `/features/launchpad`, FAQ, pricing rows; product `LAUNCHPAD_PLAN.md` |
| C5 | **AI Agent Builder** is shown as available (home, `/ai-agent-builder`, pricing rows, FAQ). Product: M6.1 built, a real agent run still "testing left"; only the Lead and Support templates are usable, the other 8 are waitlist | website product page and home; product Agents marketplace |
| C6 | `/grievance` timeline: "reply within 30 days" | `/grievance`, `/privacy` rights section |
| C7 | Privacy "we erase within [RETENTION_DAYS] days": product behaviour is **30 days locked and restorable, then erased on day 30** | `/privacy` retention section |
| C8 | Grievance email `sonaxia.ai@gmail.com` is a different brand/identity from jiniax.com | grievance details (see G) |
| C9 | "Credit restoration for failed operations" is stated on the refund page for one case only; the credits page does not explain deduction timing | `/credits`, `/refund` |
| C10 | Policies still carry the "Draft, to be reviewed by a lawyer" label, which is incompatible with "final" public policies | `LegalPage.astro` |

---

## D. Critical issues before launch

1. **Choose the refund/billing model (section 0).** Everything else depends on it.
2. **Website and app prices must match** (C2). Today a reviewer would see two different price lists.
3. **No real payment gateway is live in the product yet** (test provider until a gateway is approved and its adapter is tested in the gateway's test mode). Checkout cannot be shown working end to end until then.
4. **Unresolved placeholders** on the website: `RETENTION_DAYS`, `REPLY_HOURS`; the registered address has only locality and PIN (no street/PO/district). Placeholders must not go live.
5. **Agent Builder wording** (C5): do not say "available" for something not yet usable; do not say "Coming soon" if you prefer not to. Needs one honest wording (see G).
6. **Grievance process** must acknowledge in 48 hours and redress within a month (B7/C6). Source: Consumer Protection (E-Commerce) Rules, 2020, rule 4(5); a 2026 amendment is reported — verify the Gazette text before relying on the 2020 wording.
7. **The live website is stale.** `main` still has the older pages (refund 14-day text, Pro ladder, no grievance page). About 24 local files are uncommitted.

## E. High priority

1. Data Deletion Policy page (B1) using the real behaviour (section "Data deletion facts" below).
2. Product Disclosure page/section (B4), no unsupported guarantees.
3. Pricing & Spark Policy page (B3): how Sparks are deducted, expiry, restoration for failed tasks, free vs paid, subscription/pass vs top-up.
4. Account-level "Export My Data" (B5) and an "Integrations" list with disconnect (B6) — or do not promise them on the website.
5. Checkout disclosure: quantity, total, taxes, validity, refund line, Terms and Refund links before the Pay button (Terms link exists; Refund link and the refund sentence are missing).
6. Replace "credits" with "Sparks" across the website (C3), or reverse the product — one word.
7. Lawyer review of all policies; then remove the draft label.

## F. Medium priority

- Fix the "Updated 1 December 2026" label (site-wide constant) so each policy shows its own last-updated date.
- Cookie Policy (B2): the website sets no cookies (theme in localStorage); the app uses sign-in storage and local settings. Confirm exactly what Supabase sign-in stores before writing it.
- llms.txt, FAQ, compare, guides mention credits, "free Launchpad", "promotion wallet" — update together with C2–C4.
- Delivery page: `REPLY_HOURS`.
- HTTPS, www→apex redirect, CSP header, error/empty/loading states on the app side: not verifiable from here; add to the launch checklist.
- Lighthouse on the live URL after deploy.

---

## G. Information needed from the owner (nothing here was invented)

1. **Refund/billing model** (section 0): (a) one-time 30-day pass + 7-day refund if unused [built]; (b) non-refundable + auto-renewing subscriptions [needs product changes: renewals, cancel, remove self-serve refund]; or (c) other.
2. **Plans and prices**: the ₹499 / ₹2,499 / ₹4,999 passes (app) or the $/₹ ladder (website)? USD pricing at all?
3. **Street/PO/district of the registered address** (only "Khanakul, West Bengal – 712613" is known). Gateways normally need the full KYC address.
4. **Grievance officer's designation** (not provided; not invented) and whether a `jiniax.com` address can be used instead of `sonaxia.ai@gmail.com`.
5. **Agent Builder wording** for the next ~week. Suggested: "AI Agent Builder — in development, launching shortly" with nothing claiming it works today.
6. **Launchpad**: free listing for everyone (product plan) or paid only (your message)?
7. **Data retention periods** you want published. From the product docs (locked 2026-12-12): erase on day 30 after the delete request; kept: payment orders and invoices (tax law), Spark ledger (amounts only), audit log (ids only), activity logs with IP for 1 year; Supabase daily backups age out in "about 7 days" (**unverified**). Confirm these before they go on a public page.
8. **GST**: "18% added once GST-registered" — are you registered, and what is the GSTIN?
9. **Support reply times** (`REPLY_HOURS`).
10. Whether the draft label should stay until a lawyer has reviewed.

### Data deletion facts found in the product (for B1, to be confirmed)
- **PostgreSQL (Supabase):** account locked for 30 days (restorable), then projects, chats, assets, agents, connections, notifications and other user content are erased; the user row is anonymised; Sparks zeroed.
- **Kept:** payment orders and invoices, Spark ledger (amounts), audit log (ids), activity logs with IP (1 year).
- **Backups:** Supabase's daily backups age out by themselves (~7 days, unverified). No extra backup copy.
- **Redis:** not used in the code. **Object storage:** project files are removed with the project (the deletion job removes assets); confirm the object-store bucket cleanup in a test.
- **Third parties** (OpenRouter and the AI model providers, Cloudflare, Daytona, Google Cloud, Brave, Resend, payment gateways) keep their own copies under their own policies; deletion at Jiniax does not delete data they already hold. The policy must say so.
- A project with a live Jiniax Cloud database is skipped for an admin (logged); say this honestly.

---

## Regulatory review (what I could and could not verify)

**A. Mandatory law (applicability to be confirmed by a lawyer)**
- **Consumer Protection Act, 2019 and Consumer Protection (E-Commerce) Rules, 2020**: an e-commerce entity must display the grievance officer's name, contact and designation and must acknowledge complaints within 48 hours and redress within one month (rule 4(4)/(5), confirmed in several sources; a 2026 amendment is reported but I did not verify its text). Also seller details and clear price/refund information. Whether a SaaS seller counts as an "e-commerce entity" is a lawyer question; treating it as applicable is the safer reading.
- **DPDP Act, 2023 and DPDP Rules, 2025**: Rules notified November 2025, phased over about 18 months; the Board provisions took effect at once and most duties for data fiduciaries come later (sources disagree on exact dates; check Gazette G.S.R. 777(E)). Plan for notice, consent, access, correction, erasure, grievance and children's data now; do not claim "DPDP compliant".
- **RBI**: card data must not be stored by the merchant. The product follows this (the gateway handles card/UPI details).

**B. Payment gateway requirements (from the gateways' public pages)**
- Razorpay: About, Contact, Pricing, Terms, Privacy and Refund/Cancellation links; a sample invoice; website reviewed against the business category.
- Paddle (if used): public Terms, Refund Policy, Privacy; refund window of at least 14 days; Paddle named as Merchant of Record.
- Cashfree: not researched in this audit.

**C. Recommended best practice**
- Each policy shows its own last-updated date; plain language; same facts everywhere; a visible support route in the app; a data export; a clear list of what is kept after deletion.

I do not claim Jiniax is compliant or approved by any gateway.

---

## H. Exact pages and components needing change (once approved)

**Website repo**
- `src/pages/terms.astro`, `refund.astro`, `privacy.astro`, `delivery.astro`, `contact.astro`, `grievance.astro` — model decision, dates, placeholders, grievance officer details and 48-hour/one-month wording.
- New: `src/pages/data-deletion.astro`, `cookies.astro`, `pricing-policy.astro`, `product-disclosure.astro`; footer links in `src/components/Footer.astro`; `src/lib/pages.ts`.
- `src/config/site.ts` (`legal`: proprietor name, address, grievance officer and email, retention, reply hours, effective and updated dates).
- `src/lib/pricing.ts`, `src/pages/pricing.astro`, `src/pages/credits.astro`, home pricing block in `src/pages/index.astro`, `src/content/faq.yaml`, `src/lib/llms.ts`, compare pages — prices and wording (Sparks, passes).
- `src/components/LegalPage.astro` — per-page last-updated date; draft label.
- `src/pages/ai-agent-builder` content in `src/content/products.yaml`, home section, pricing row — Agent wording.

**Product repo (separate approval)**
- `apps/web/src/home/BuySheet.tsx` — refund line and Refund-policy link before Pay (and non-refundable notice if model b).
- `apps/web/src/home/AccountPage.tsx` — Export My Data, Integrations list, links to the new policy pages.
- `apps/web/src/legal.ts` — new links (data deletion, cookies, grievance).
- If model (b): `apps/api/src/payments/*` (renewals, cancel), remove self-serve refund.

## I. Implementation plan

1. **Decide** items G1–G6 (one short conversation).
2. **Website, phase 1 (after approval, no deploy):** apply the chosen model to Terms/Refund/Pricing/Credits/FAQ/llms.txt; fill facts; Sparks wording; grievance process text; fix dates; Agent wording.
3. **Website, phase 2:** add Data Deletion, Cookie, Pricing & Spark policy and Product Disclosure pages from the confirmed facts; footer links; extend `npm run check:payments` to cover them.
4. **Product:** checkout refund disclosure; Account → Export My Data, Integrations list; legal links.
5. **Verify**: run all checks and the gateway checklist; test deletion on staging including object storage; verify HTTPS and checkout on the real domain.
6. **Lawyer review**, then remove the draft label.
7. **Deploy** only after your explicit approval and after a gateway's test-mode checkout works.

## Uncommitted work currently on this branch (not live)
Business details, Grievance page, Sparks-based `/refund`, "Coming soon" removal, pricing INR display, policy rewrites (about 24 files).
