/**
 * Single source of truth for brand details.
 * The name and domains are NOT final — change them here only.
 *
 * Placeholders (founder to fill):
 *   domain        ← {{BRAND_DOMAIN}}   (".example" is a reserved, non-real TLD)
 *   contactEmail  ← {{CONTACT_EMAIL}}
 */
const domain = 'jiniax.com';

export const site = {
  name: 'Jiniax',
  domain,
  url: `https://${domain}`,
  appUrl: `https://app.${domain}`,
  contactEmail: `hello@${domain}`,
  tagline: "Say it. It's built.",
  /** Shown in the footer and in JSON-LD; leave empty until accounts exist. */
  social: [] as { name: string; url: string }[],
  /** Text logo until the real logo exists. Set a path in /public to switch. */
  logo: '/logo.png' as string | null,
  status: 'Open to everyone — start free at app.jiniax.com',
  /** Temporary Cloudflare address: always noindex (duplicate of the real domain). */
  tempHost: 'obses-website.aashiqbahi786.workers.dev',
  /** True while the contact email above is not set up yet. */
  placeholders: true,
  /**
   * Pre-launch: the site is built ahead of the product launch (founder 2026-11-20).
   * While true: `X-Robots-Tag: noindex` header (added to dist/_headers at build),
   * `<meta name="robots" content="noindex">` on every page, and no sitemap in robots.txt.
   * Launch day: set `domain` above to the real domain (canonical, sitemap, OG and
   * JSON-LD all read it) and set this to false.
   */
  prelaunch: true,
  /**
   * Legal and business details for policy pages and payment-gateway review (Razorpay, Paddle).
   * Founder fills these; empty fields are hidden on the site and listed by `npm run check:payments`.
   * They must match the KYC documents and bank account exactly.
   */
  legal: {
    /** Registered business name, exactly as on KYC/GST (e.g. a proprietorship trading as Jiniax). */
    businessName: '' as string,
    /** e.g. 'Sole proprietorship', 'Private Limited Company', 'LLP'. */
    businessType: '' as string,
    /** Full registered address on one line. */
    address: '' as string,
    /** Support phone with country code. */
    phone: '' as string,
    /** GSTIN, if registered. Optional. */
    gstin: '' as string,
    /** Grievance Officer name (India DPDP Act / IT Rules). */
    grievanceOfficer: '' as string,
    supportEmail: `hello@${domain}`,
    /** Full refund window, in days, from any payment (founder 2026-12-01: 14). */
    refundDays: 14,
    jurisdiction: 'Kolkata, West Bengal, India',
    /** Payment processors (founder 2026-12-01: Razorpay first for India/INR, then Paddle for USD worldwide). */
    paddleEnabled: true,
    razorpayEnabled: true,
    policiesUpdated: '2026-12-01',
  },
  /** Date the site content was last reviewed (WebPage dateModified, "Updated" label, sitemap lastmod). Update when content changes. */
  contentUpdated: '2026-12-01',
} as const;

export const nav = [
  { href: '/products', label: 'Products' },
  { href: '/features/smart-code-graph', label: 'Graph Engine' },
  { href: '/features/launchpad', label: 'Launchpad' },
  { href: '/guides', label: 'Guides' },
  { href: '/pricing', label: 'Pricing' },
] as const;
