// Payment-gateway review readiness (Razorpay, second gateway). Run after `npm run build`.
// Lists founder details still missing and verifies what a reviewer will look at.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const read = (p) => readFileSync(join(dist, p), 'utf8');
const pages = [];
(function walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html') && !/<meta http-equiv="refresh"/.test(readFileSync(p, 'utf8'))) pages.push(p);
  }
})(dist);

const missing = new Set();
const problems = [];
const policy = ['privacy', 'terms', 'refund', 'delivery', 'contact', 'grievance', 'pricing-policy', 'data-deletion', 'cookies', 'product-disclosure'];

// 1. Placeholders still on the site
for (const p of pages) for (const m of readFileSync(p, 'utf8').matchAll(/data-fill-missing="([A-Z_]+)"/g)) missing.add(m[1]);

// 2. Five policy pages exist and are linked from the footer of every page
for (const n of policy) if (!existsSync(join(dist, `${n}.html`))) problems.push(`Page /${n} is not built`);
for (const p of pages) {
  const html = readFileSync(p, 'utf8');
  const footer = html.match(/<footer[\s\S]*<\/footer>/)?.[0] ?? '';
  for (const n of policy) if (!footer.includes(`href="/${n}"`)) problems.push(`${p.replace(dist, '/')}: footer does not link /${n}`);
}

// 3. No unfinished text anywhere
for (const p of pages) {
  const t = readFileSync(p, 'utf8').replace(/<script[\s\S]*?<\/script>/g, '');
  for (const bad of [/lorem ipsum/i, /under construction/i, /\bTODO\b/, /obsess\.example/i]) if (bad.test(t)) problems.push(`${p.replace(dist, '/')}: contains ${bad}`);
}

// 4. No "Coming soon" wording anywhere (founder 2026-12-13)
for (const p of pages) if (/coming soon/i.test(readFileSync(p, 'utf8').replace(/<script[\s\S]*?<\/script>/g, ''))) problems.push(`${p.replace(dist, '/')}: contains "Coming soon"`);
for (const f of ['llms.txt', 'llms-full.txt']) if (existsSync(join(dist, f)) && /coming soon/i.test(read(f))) problems.push(`/${f}: contains "Coming soon"`);

// 4b. Wording rules (founder 2026-12-13): Sparks not credits, rupees only, no renewals/subscriptions, no Paddle, no old email
const textOf = (p) => readFileSync(p, 'utf8').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
const banned = [
  [/\bcredits?\b(?! card)/i, '"credit(s)" (the word is Sparks)'],
  [/\$\s?\d/, 'a dollar price'],
  [/\bUSD\b/, 'USD'],
  [/Paddle/i, 'Paddle'],
  [/sonaxia/i, 'the old grievance email'],
  [/launching shortly|in development|coming soon/i, '"coming soon" style wording'],
  [/\bConnector\b/, '"Connector"'],
  [/\bsubscri(?:be|ption)/i, '"subscription"'],
];
for (const p of pages) {
  const name = p.replace(dist, '/');
  if (name.startsWith('/compare/') || name === '/benchmarks.html') continue;
  const t = textOf(p);
  for (const [re, label] of banned) {
    const m = t.match(re);
    if (!m) continue;
    // allowed: "no subscription" on pricing-style pages
    if (label === '"subscription"' && /no subscription|no auto-renew, no subscription/i.test(t) && !/subscriptions? (renew|are)/i.test(t)) continue;
    problems.push(`${name}: contains ${label} ("...${t.slice(Math.max(0, m.index - 30), m.index + 40).replace(/\s+/g, ' ')}...")`);
  }
  const r = t.match(/renew(?!al)/i);
  if (r && !/auto-renew|renew automatically/i.test(t.slice(Math.max(0, r.index - 6), r.index + 20))) problems.push(`${name}: mentions "renew"`);
  if (/renew automatically|automatically renew/i.test(t)) problems.push(`${name}: says it renews automatically`);
}

// 5. Draft label on the four policy pages
for (const n of ['privacy', 'terms', 'refund', 'delivery', 'grievance', 'pricing-policy', 'data-deletion', 'cookies', 'product-disclosure']) if (existsSync(join(dist, `${n}.html`)) && !/Draft, to be reviewed by a lawyer/.test(read(`${n}.html`))) problems.push(`/${n}: draft label missing`);

// 6. Prices visible in rupees; GST note; Spark explanation
if (existsSync(join(dist, 'pricing.html'))) {
  const pr = read('pricing.html');
  for (const price of ['₹499', '₹2,499', '₹4,999', '₹1,249']) if (!pr.includes(price)) problems.push(`/pricing: ${price} not in the page HTML`);
  if (!/id="gst"/.test(pr)) problems.push('/pricing: GST note missing');
  if (!/What is a Spark\?/.test(pr)) problems.push('/pricing: "What is a Spark?" missing');
}

// 7. Brand must not be presented as a registered company; contact details consistent
for (const p of pages) {
  const t = readFileSync(p, 'utf8').replace(/<script[\s\S]*?<\/script>/g, '');
  if (/Private Limited|Pvt\.? ?Ltd|\bLLP\b|registered company(?! )/i.test(t.replace(/not a registered company/gi, ''))) problems.push(`${p.replace(dist, '/')}: may present the brand as a registered company`);
}
if (existsSync(join(dist, 'contact.html'))) {
  const c = read('contact.html');
  for (const must of ['Kolkata, West Bengal, India', '8515065571', 'support@jiniax.com', 'Monday–Friday, 10 AM–6 PM', 'Individual / sole proprietor']) if (!c.includes(must)) problems.push(`Contact is missing "${must}"`);
}
for (const n of ['privacy', 'terms', 'refund', 'delivery', 'grievance', 'pricing-policy', 'data-deletion', 'cookies', 'product-disclosure']) if (existsSync(join(dist, `${n}.html`)) && !/support@jiniax\.com/.test(read(`${n}.html`))) problems.push(`/${n}: support email missing`);
if (existsSync(join(dist, 'refund.html')) && !/within 7 days of payment/.test(read('refund.html'))) problems.push('/refund: 7-day refund rule missing');

if (missing.size) { console.log('Founder details still missing (shown as [PLACEHOLDER] on the site):'); for (const m of missing) console.log('  - ' + m); }
if (problems.length) { console.log('Problems:'); for (const p of problems) console.log('  - ' + p); }
if (missing.size || problems.length) process.exitCode = 1;
else console.log('✓ payment review checklist complete');
