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
   * Legal and business details for policy pages and payment-gateway review (Razorpay, Cashfree).
   * Founder fills these; empty fields are hidden on the site and listed by `npm run check:payments`.
   * They must match the KYC documents and bank account exactly.
   */
  legal: {
    /** Brand name. Jiniax is a brand, NOT a registered company: never describe it as a legal entity. */
    businessName: 'Jiniax' as string,
    businessType: 'Individual / sole proprietor' as string,
    country: 'India' as string,
    /** City and state only. */
    location: 'Kolkata, West Bengal, India' as string,
    proprietorName: 'Maidul Mallick' as string,
    // [FOUNDER: full KYC address — street/village, PO, PS, district, Khanakul, West Bengal 712613]
    // Used on Contact, Terms, Refund, Grievance and invoices. Never publish until filled.
    registeredAddress: '' as string,
    phone: '8515065571' as string,
    supportEmail: `hello@${domain}`,
    supportHours: 'Monday–Friday, 10 AM–6 PM' as string,
    // [FOUNDER: grievance officer's full name] The 2026-12-12 brief named "Vinay Goswami"; the 2026-12-13 answers
    // say "Proprietor and Grievance Officer". Confirm the name before publishing.
    grievanceOfficer: '' as string,
    grievanceDesignation: 'Proprietor and Grievance Officer' as string,
    /** Days until a deleted account is erased (product: 30). */
    retentionDays: '30' as string,
    /** Support reply time (founder 2026-12-13). */
    replyText: '24 working hours (Mon–Fri, 10:00–18:00 IST)' as string,
    // [FOUNDER: GST status] set to 'registered' (and fill gstin) or 'not-registered'. Never show a GSTIN until it exists.
    gstStatus: '' as '' | 'registered' | 'not-registered',
    gstin: '' as string,
    // [FOUNDER/CA: years the GST law requires payment orders and invoices to be kept]
    taxRetentionYears: '' as string,
    // [VERIFY: set to 'yes' after checking the exact cookie/storage names in the live app]
    cookiesVerified: '' as string,
    /** City whose courts have jurisdiction (Terms). */
    city: 'Kolkata' as string,
    /** Last-updated date shown on each policy page that changed (YYYY-MM-DD). */
    updated: '2026-12-13' as string,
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
