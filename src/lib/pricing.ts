/**
 * Jiniax pricing (LOCKED 2026-12-01). Must match the app's Plans & credits page and
 * packages/shared/src/catalog.ts in the platform repo. Do not invent prices or features.
 * INR = USD × ₹92.05 (rate of 2026-12-01), whole rupees; taxes as applicable.
 */
import { site } from '../config/site';

export const inrRate = { value: 92.05, date: '2026-12-01' };

export const freeGrants = [
  '5 build credits a day, up to 30 per calendar month (reset 00:00 UTC; used the same day)',
  '4 AI credits a month (AI inside your apps)',
  '20 Cloud credits a month (Jiniax Cloud)',
  '1 Connector credit a month (integrations)',
];
export const grantsNote = 'Used up your AI, Cloud or Connector credits? The rest comes from your main credits (daily, then monthly, then extra).';

export const freePlan = {
  name: 'Free',
  tagline: 'Try Jiniax and build your first apps.',
  cta: { label: 'Get started', href: site.appUrl },
  ticks: [
    'No credit card needed',
    'Build websites, web apps, Android apps, Cinematic websites and pitch decks',
    'Visual Editor and Theme Library (48+ themes)',
    '5 jiniax.app sites',
    'Jiniax Cloud (hosting and database)',
    'Basic SEO and security on every site',
    'Download your code or push it to GitHub',
  ],
};

export type Level = '5' | '25' | '50' | '100';
export interface Tier {
  credits: number;
  level: Level;
  usd: { monthly: number; yearly: number };
  inr: { monthly: number; yearly: number };
  save?: string;
}

/** Pro credit ladder. Yearly = price per month; billed yearly = yearly × 12. */
export const proTiers: Tier[] = [
  { credits: 20, level: '5', usd: { monthly: 5, yearly: 4 }, inr: { monthly: 460, yearly: 368 } },
  { credits: 100, level: '25', usd: { monthly: 25, yearly: 21 }, inr: { monthly: 2301, yearly: 1933 } },
  { credits: 200, level: '50', usd: { monthly: 50, yearly: 42 }, inr: { monthly: 4602, yearly: 3866 } },
  { credits: 400, level: '100', usd: { monthly: 100, yearly: 84 }, inr: { monthly: 9205, yearly: 7732 } },
  { credits: 800, level: '100', usd: { monthly: 200, yearly: 167 }, inr: { monthly: 18410, yearly: 15372 } },
  { credits: 1200, level: '100', usd: { monthly: 294, yearly: 245 }, inr: { monthly: 27063, yearly: 22552 }, save: 'save 2%' },
  { credits: 2000, level: '100', usd: { monthly: 480, yearly: 400 }, inr: { monthly: 44184, yearly: 36820 }, save: 'save 4%' },
  { credits: 3000, level: '100', usd: { monthly: 705, yearly: 588 }, inr: { monthly: 64895, yearly: 54125 }, save: 'save 6%' },
];
export const defaultTierIndex = 1; // 100 credits ($25)

export const proPlan = {
  name: 'Pro',
  tagline: 'For people building and launching real products.',
  cta: { label: 'Upgrade', href: `${site.appUrl}/#/plans` },
  ticks: [
    'Unused monthly credits roll over (valid 2 months)',
    'On-demand credit top-ups (never expire)',
    'Unlimited jiniax.app sites',
    'Remove the Jiniax badge',
    'Your brand theme on every app (colours and fonts)',
    'Email support',
  ],
  dailyLine: { '5': '+ 5 build credits every day (up to 30 a month)', other: '+ 5 build credits every day, all month, on top of your monthly credits' },
  dailyNote: "That's 150 more in a 30-day month, on top of your monthly credits.",
  modelNote: 'Free and the $5 plan run on our faster, lighter AI model.',
};

/** Features by price level. null = not included (row hidden for that level). */
export const levelFeatures: { name: string; values: Record<Level, string | null> }[] = [
  { name: 'AI App Builder', values: { '5': '✓', '25': '✓', '50': '✓', '100': '✓' } },
  { name: 'AI Agent Builder', values: { '5': 'basic', '25': '✓', '50': '✓', '100': '✓' } },
  { name: 'Graph Memory', values: { '5': 'basic', '25': '✓', '50': 'advanced', '100': 'advanced' } },
  { name: 'Graph Search', values: { '5': 'basic', '25': '✓', '50': '✓', '100': '✓' } },
  { name: 'Launchpad', values: { '5': '7 days', '25': '30 days', '50': '30 days', '100': '30 days' } },
  { name: 'Product Showcase', values: { '5': '✓', '25': '✓', '50': '✓', '100': '✓' } },
  { name: 'Feedback & Collaboration', values: { '5': 'basic', '25': '✓', '50': 'advanced', '100': 'advanced' } },
  { name: 'Promotion wallet', values: { '5': null, '25': '$5', '50': '$5', '100': '$10' } },
  { name: 'APK/AAB export', values: { '5': null, '25': '✓', '50': '✓', '100': '✓' } },
  { name: 'Custom domain', values: { '5': null, '25': '✓', '50': '✓', '100': '✓' } },
  { name: 'SEO/AEO', values: { '5': 'basic', '25': '✓', '50': 'advanced', '100': 'advanced' } },
  { name: 'Google Search Console', values: { '5': null, '25': '✓', '50': '✓', '100': '✓' } },
  { name: 'Advanced animations', values: { '5': null, '25': 'basic', '50': '✓', '100': '✓' } },
  { name: 'Team permissions', values: { '5': null, '25': null, '50': 'basic', '100': 'advanced' } },
];

export const topUps = [
  { credits: 20, usd: '$5', inr: '₹460' },
  { credits: 50, usd: '$12.50', inr: '₹1,151' },
  { credits: 100, usd: '$25', inr: '₹2,301' },
  { credits: 200, usd: '$50', inr: '₹4,602' },
  { credits: 400, usd: '$100', inr: '₹9,205' },
];

export const creditTypes = [
  { name: 'Build credits', pays: 'The builder: AI builds, edits, chat, images, voice, Android builds', given: 'Daily + monthly + extra' },
  { name: 'AI credits', pays: 'AI inside your apps and agents', given: '4 a month on every plan' },
  { name: 'Cloud credits', pays: 'Jiniax Cloud hosting and database', given: '20 a month on every plan' },
  { name: 'Connector credits', pays: 'Integrations', given: '1 a month on every plan' },
];

export const pricingFaq = [
  { q: 'What is a credit?', a: '1 credit = $0.25 of work. Bigger changes use more credits.' },
  { q: 'When do daily credits reset?', a: 'Every day at 00:00 UTC (5:30 AM India). Use them the same day.' },
  { q: 'How many daily credits on Free?', a: '5 a day, up to 30 per calendar month.' },
  { q: 'Do monthly credits expire?', a: 'Unused plan credits roll over while you are subscribed, valid 2 months.' },
  { q: 'Do extra credits expire?', a: 'No, never.' },
  { q: 'What happens when AI or Cloud credits run out?', a: 'The rest comes from your main credits. If you have none left, AI inside your app pauses, your site stays live, and we alert you to top up.' },
  { q: 'Can I pay in rupees?', a: 'Yes, switch to "₹ India". Taxes as applicable.' },
  { q: 'Monthly or yearly?', a: 'Yearly gives 2 months free.' },
  { q: 'Refunds?', a: 'See the Refund policy at jiniax.com/refund.' },
];

export const usd = (n: number) => '$' + n.toLocaleString('en-US');
export const inr = (n: number) => '₹' + n.toLocaleString('en-IN');
