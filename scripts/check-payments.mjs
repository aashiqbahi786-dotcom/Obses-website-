// Payment-gateway readiness (Razorpay + Paddle website review). Lists what is still missing.
import { existsSync, readFileSync } from 'node:fs';
const cfg = readFileSync(new URL('../src/config/site.ts', import.meta.url), 'utf8');
const pricing = readFileSync(new URL('../src/lib/pricing.ts', import.meta.url), 'utf8');
const val = (k) => cfg.match(new RegExp(`${k}: '([^']*)'`))?.[1] ?? '';
const missing = [];
for (const [k, label] of [['businessName', 'Registered business name (as on KYC)'], ['businessType', 'Business type'], ['address', 'Registered address'], ['phone', 'Support phone'], ['grievanceOfficer', 'Grievance Officer name']])
  if (!val(k)) missing.push(label);
if (!/inr: '/.test(pricing)) missing.push('INR prices for India (src/lib/pricing.ts)');
const dist = new URL('../dist/', import.meta.url).pathname;
for (const page of ['about', 'contact', 'pricing', 'terms', 'privacy', 'refund-policy', 'delivery-policy'])
  if (!existsSync(`${dist}${page}.html`)) missing.push(`Page /${page} not built`);
const terms = existsSync(`${dist}terms.html`) ? readFileSync(`${dist}terms.html`, 'utf8') : '';
if (!/Paddle\.com is the Merchant of Record/.test(terms)) missing.push('Terms must name Paddle.com as Merchant of Record');
if (/Draft, to be reviewed/.test(terms)) missing.push('Terms still marked as draft');
if (missing.length) { console.log('Payment review: still missing'); for (const m of missing) console.log('  - ' + m); process.exitCode = 1; }
else console.log('✓ payment review checklist complete');
