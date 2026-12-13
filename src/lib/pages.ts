/** Meta for hand-written pages. Collection pages get theirs from content. */
export interface PageMeta {
  path: string;
  title: string;
  description: string;
  /** breadcrumb label */
  label: string;
}

export const staticPages = {
  home: {
    path: '/',
    label: 'Home',
    title: 'Jiniax — Build, Launch and Grow Digital Products with AI',
    description:
      'Build websites, apps and AI agents with AI, launch them on Jiniax Launchpad, get early feedback, collaborate and promote them — all in one place.',
  },
  products: {
    path: '/products',
    label: 'Products',
    title: 'Jiniax Products — 5 AI Builders in One Place',
    description:
      'Website builder, web app builder, Android app builder, AI agent builder and 3D scroll website builder. Describe it in your language; Jiniax builds it.',
  },
  product: {
    path: '/product',
    label: 'How it works',
    title: 'Product — How the Jiniax AI App Builder Works',
    description:
      'The Jiniax builder in detail: Brainstorm and Build modes, text, photo, voice and PDF input, live preview, checks, publishing and Sparks.',
  },
  features: {
    path: '/features',
    label: 'Features',
    title: 'Features — Everything Jiniax Can Do, and What Is Next',
    description:
      'All Jiniax features: build, preview, Fix with AI, publish, custom domains, backends, export, Launchpad showcase, ads promotion and the code graph.',
  },
  useCases: {
    path: '/use-cases',
    label: 'Use cases',
    title: 'Use Cases — What People Build with Jiniax',
    description:
      'Restaurants, cafés, farm and food businesses, shops, creators, students, startups and agencies: what Jiniax builds for each, with example prompts.',
  },
  guides: {
    path: '/guides',
    label: 'Guides',
    title: 'Guides — Build, Launch and Grow Without Coding',
    description:
      'Step-by-step guides: build a website or Android app without coding, create an AI agent, test your MVP, get first users and publish on your own domain.',
  },
  sitemap: {
    path: '/sitemap',
    label: 'Sitemap',
    title: 'Sitemap — All Jiniax Pages',
    description: 'Every page on the Jiniax website in one place: products, features, guides, use cases, comparisons, pricing and company pages.',
  },
  why: {
    path: '/why-jiniax',
    label: 'Why Jiniax',
    title: 'Why Jiniax — 8 Ways It Is Different',
    description:
      'Built for non-coders in their own language, phone-first, five products in one place, honest checks, clear cost, ownership and launch support.',
  },
  compare: {
    path: '/compare',
    label: 'Compare',
    title: 'Compare Jiniax with Other AI App Builders',
    description:
      'Factual comparisons of Jiniax with Lovable, Bolt.new, Replit, v0, Emergent and Dora AI. Sources and dates for every competitor fact.',
  },
  benchmarks: {
    path: '/benchmarks',
    label: 'Benchmarks',
    title: 'Benchmarks — Internal Evals of the Jiniax Agent',
    description:
      'How we test Jiniax and the results: Android apps meeting requirements, preview speed, typecheck and publishing, with sample sizes and limits.',
  },
  pricing: {
    path: '/pricing',
    label: 'Pricing',
    title: 'Plans & Sparks — Jiniax Pricing',
    description:
      'Jiniax plans in rupees: Free, Starter ₹499, Pro ₹2,499 and Business ₹4,999, one-time 30-day passes with no auto-renew. Spark top-ups and refund rules.',
  },
  about: {
    path: '/about',
    label: 'About',
    title: 'About Jiniax — Building Apps in Your Own Language',
    description:
      'Why Jiniax exists: to let anyone, in any language and from any phone, turn an idea into a working website or app they own.',
  },
  contact: {
    path: '/contact',
    label: 'Contact',
    title: 'Contact Jiniax',
    description: 'Questions, partnerships or press? Email the Jiniax team.',
  },
  privacy: {
    path: '/privacy',
    label: 'Privacy',
    title: 'Privacy Policy — Jiniax',
    description: 'How Jiniax collects, uses, shares and protects personal data on the website, in the builder and in payments, and how to reach us.',
  },
  grievance: {
    path: '/grievance',
    label: 'Grievance redressal',
    title: 'Grievance Redressal — Jiniax',
    description: 'How to send a complaint to the Jiniax grievance officer about your account, data or a payment, what to include and how to reach us.',
  },
  refund: {
    path: '/refund',
    label: 'Refund and cancellation',
    title: 'Refund and Cancellation Policy — Jiniax',
    description: 'A plan is a one-time 30-day pass with no auto-renew. Full refund within 7 days if none of its Sparks were used. How Sparks work and how to ask.',
  },
  sparks: {
    path: '/sparks',
    label: 'How Sparks work',
    title: 'How Jiniax Sparks Work — Daily, Plan and Top-up',
    description: 'How Jiniax Sparks work: what they measure, daily, plan and top-up Sparks, how long they last, the order they are used in and what AI photos cost.',
  },
  pricingPolicy: {
    path: '/pricing-policy',
    label: 'Pricing and Spark policy',
    title: 'Pricing and Spark Policy — Jiniax',
    description: 'Jiniax prices in rupees, what each plan includes, how Sparks are used, GST, what you see before you pay and how refunds work.',
  },
  dataDeletion: {
    path: '/data-deletion',
    label: 'Data deletion',
    title: 'Data Deletion Policy — Jiniax',
    description: 'How to delete your Jiniax account: 30 days to restore, then permanent erasure. What is deleted, what is kept for law and tax, and what third parties keep.',
  },
  cookies: {
    path: '/cookies',
    label: 'Cookies',
    title: 'Cookie Policy — Jiniax',
    description: 'What Jiniax stores in your browser: no cookies on this website, a sign-in session and your settings in the app, and no advertising or tracking cookies.',
  },
  productDisclosure: {
    path: '/product-disclosure',
    label: 'Product disclosure',
    title: 'Product Disclosure — Jiniax',
    description: 'Before you build with Jiniax: AI can be wrong, you own and answer for your content, third-party services are used and there is no uptime guarantee.',
  },
  delivery: {
    path: '/delivery',
    label: 'Service delivery',
    title: 'Service Delivery Policy — Jiniax',
    description: 'Jiniax is a digital service. Access is delivered online right after payment; nothing is shipped. What happens if access does not start.',
  },
  terms: {
    path: '/terms',
    label: 'Terms',
    title: 'Terms of Service — Jiniax',
    description: 'The terms for using Jiniax: accounts, one-time plan passes, Sparks, acceptable use, ownership and liability.',
  },
} satisfies Record<string, PageMeta>;

export function ogSlug(path: string): string {
  return path === '/' ? 'home' : path.replace(/^\//, '').replace(/\//g, '__');
}
