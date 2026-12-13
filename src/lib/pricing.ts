/**
 * Jiniax plans, top-ups and Spark rules (founder-locked 2026-12-13; must match the app exactly).
 * India first, rupees only. No USD, no subscriptions: a plan is a one-time 30-day pass.
 */
export interface Plan {
  id: 'free' | 'starter' | 'pro' | 'business';
  name: string;
  price: string;
  period: string;
  sparks: string;
  tagline: string;
  /** Lines shown under "Everything in <previous>, plus" (or the full list for Free). */
  items: string[];
  highlight?: boolean;
}

export const plans: Plan[] = [
  {
    id: 'free', name: 'Free', price: '₹0', period: 'free to use', sparks: '5 Sparks a day, up to 30 a month',
    tagline: 'Try Jiniax and build your first sites.',
    items: ['Up to 5 sites', 'Publish on <name>.jiniax.app with a small “Built with Jiniax” badge', 'Static preview', 'Launch Pad free listing', 'AI photos: up to 2 per build'],
  },
  {
    id: 'starter', name: 'Starter', price: '₹499', period: 'for 30 days', sparks: '20 Sparks',
    tagline: 'More Sparks, live preview and no badge.',
    items: ['Live preview', 'No “Built with Jiniax” badge', 'Spotlight: 1,000 views a month'],
  },
  {
    id: 'pro', name: 'Pro', price: '₹2,499', period: 'for 30 days', sparks: '100 Sparks', highlight: true,
    tagline: 'For people launching real products.',
    items: ['Custom domain', 'Android app builds', 'Launch Pad boost: 7 days + 1 collaboration a month', 'Spotlight: 3,000 views a month'],
  },
  {
    id: 'business', name: 'Business', price: '₹4,999', period: 'for 30 days', sparks: '200 Sparks',
    tagline: 'More reach and more collaborations.',
    items: ['Custom domain', 'Android app builds', 'Launch Pad boost: 14 days + 2 collaborations a month', 'Spotlight: 6,000 views a month'],
  },
];

export const topUps = [
  { sparks: 20, price: '₹499' },
  { sparks: 50, price: '₹1,249' },
  { sparks: 100, price: '₹2,499' },
  { sparks: 200, price: '₹4,999' },
];

export const dailyLine = 'Every plan also gets 5 Sparks a day (Free plan: up to 30 a month).';

export const validity = [
  'Sparks from a plan last 2 months.',
  'Sparks from a top-up last 12 months.',
  'Free daily Sparks are for that day only.',
];

/** Spark types (same table as the Refund page). */
export const sparkTypes = [
  { name: 'Daily Sparks', who: 'Every plan: 5 a day. Free plan: at most 30 a month.', valid: 'That day only. Reset at 00:00 UTC (5:30 AM India).' },
  { name: 'Plan Sparks', who: 'Each plan purchase (a one-time 30-day pass).', valid: '2 months from payment.' },
  { name: 'Top-up Sparks', who: 'Bought separately.', valid: '1 year from purchase.' },
  { name: 'Free monthly grants', who: 'Every plan: 20 Cloud Sparks, 4 AI Sparks, 1 Google Search Console Spark.', valid: 'That month.' },
];

export const sparkCosts = [
  'Sparks follow the real work. A small edit is about 1 Spark; a new site is about 2–3.',
  'The app shows an estimate before you start, and you confirm.',
  'An AI photo costs 0.5 Spark (normal size) or 1 Spark (large full-width HD, paid plans).',
  'Free: up to 2 AI photos per build. The AI asks before making photos. Your own uploaded photos are free.',
  'Sparks are deducted when the work runs and settled when the task ends. A task that fails because of our error refunds its Sparks.',
];

export const sparkRules = [
  'Sparks have no cash value. They cannot be transferred or withdrawn, and are used only inside Jiniax.',
  'They are a usage allowance, not stored value or a wallet.',
  'Order of use: daily free Sparks first, then plan Sparks, then top-up Sparks (the soonest-expiring first).',
];

export const sparksFaq = [
  { q: 'What is a Spark?', a: 'Sparks are what Jiniax uses to measure work. A small edit is about 1 Spark and a new site is about 2–3. You see an estimate before you start.' },
  { q: 'When do daily Sparks reset?', a: 'Every day at 00:00 UTC (5:30 AM India). Daily Sparks are for that day only.' },
  { q: 'How many daily Sparks do I get?', a: '5 a day on every plan. On the Free plan, up to 30 a month.' },
  { q: 'How long do Sparks last?', a: 'Sparks from a plan last 2 months, Sparks from a top-up last 12 months, and free daily Sparks are for that day.' },
  { q: 'In which order are Sparks used?', a: 'Daily free Sparks first, then plan Sparks, then top-up Sparks (the soonest-expiring first).' },
  { q: 'What if a task fails?', a: 'A task that fails because of our error returns its Sparks automatically.' },
  { q: 'Can I sell or transfer Sparks, or take them out as cash?', a: 'No. Sparks have no cash value, cannot be transferred or withdrawn, and are used only inside Jiniax.' },
  { q: 'What happens when all my Sparks are used?', a: 'AI inside your apps pauses. Your published sites stay live.' },
];

export const pricingFaq = [
  { q: 'What is a Spark?', a: 'Sparks are what Jiniax uses to measure work. A small edit is about 1 Spark and a new site is about 2–3. You see an estimate before every task.' },
  { q: 'Is there auto-renew?', a: 'No. A plan is a one-time payment for a 30-day pass. There is no auto-renew and nothing to cancel. Buy again to continue.' },
  { q: 'Can I get a refund?', a: 'Yes. You get a full refund within 7 days of payment if none of that purchase’s Sparks were used. This applies to any plan or top-up, including repeat purchases. See the Refund policy.' },
  { q: 'How do I ask for a refund?', a: 'In the app: Account → Billing history → Request refund.' },
  { q: 'Is there a free plan?', a: 'Yes. Free is ₹0 with 5 Sparks a day, up to 30 a month, up to 5 sites and a free Launch Pad listing.' },
  { q: 'What does GST mean for my price?', a: 'See the GST note on this page. Any GST is shown before you pay.' },
  { q: 'What are top-ups?', a: 'Extra Sparks you can buy on any plan: 20 for ₹499, 50 for ₹1,249, 100 for ₹2,499 or 200 for ₹4,999. They last 12 months.' },
];
