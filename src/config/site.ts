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
  contactEmail: `support@${domain}`,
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
    // Confirmed by founder 2026-12-13. District not given: add it if it is on the KYC address.
    addressLine: 'Village and PO Ghoshpur, PS Khanakul, Khanakul' as string,
    district: 'Hooghly' as string,
    addressState: 'West Bengal 712613' as string,
    phone: '8515065571' as string,
    // Proprietor's own mobile (same as the payment-gateway KYC). Shown only on /contact, which is noindex.
    proprietorPhone: '8513912234' as string,
    supportEmail: `support@${domain}`,
    supportHours: 'Monday–Friday, 10 AM–6 PM' as string,
    // Founder 2026-12-13: Vinay Goswami. His designation is not confirmed, so it says only "Grievance Officer".
    grievanceOfficer: 'Vinay Goswami' as string,
    grievanceDesignation: '' as string, // PENDING (founder): the officer's real designation. Shows as [GRIEVANCE_DESIGNATION] until filled.
    /** Days until a deleted account is erased (product: 30). */
    retentionDays: '30' as string,
    /** Support reply time (founder 2026-12-13). */
    replyText: '24 working hours (Mon–Fri, 10:00–18:00 IST)' as string,
    // Founder 2026-12-13: not registered (registration pending). Never show a GSTIN until it exists.
    gstStatus: 'not-registered' as '' | 'registered' | 'not-registered',
    gstin: '' as string,
    // 6 years (changed from 1 on 2026-12-14: tax and accounting records are usually kept longer). CA to confirm.
    taxRetentionYears: '6' as string,
    // Founder 2026-12-13: publish without exact cookie names (names not verified).
    cookiesVerified: 'founder-approved' as string,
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
