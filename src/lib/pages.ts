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
      'Build websites, apps and AI agents with AI, launch them free on Jiniax Launchpad, get early feedback, collaborate and promote them — all in one place.',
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
      'The Jiniax builder in detail: Brainstorm and Build modes, text, photo, voice and PDF input, live preview, checks, publishing and credits.',
  },
  features: {
    path: '/features',
    label: 'Features',
    title: 'Features — Everything Jiniax Can Do, and What Is Next',
    description:
      'All Jiniax features: build, preview, Fix with AI, publish, custom domains, backends, export, Launchpad showcase, free ads promotion and the code graph.',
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
    title: 'Plans & Credits — Jiniax Pricing',
    description:
      'Jiniax pricing: Free plan with daily build credits, Pro from $5 a month with 20 to 3,000 credits, yearly 2 months free, extra credits, in USD or rupees.',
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
  invite: {
    path: '/invite',
    label: 'Request an invite',
    title: 'Request an Invite to the Jiniax Alpha',
    description:
      'Jiniax is in invite-only Alpha. Tell us what you want to build and request an invite to try the AI app builder.',
  },
  privacy: {
    path: '/privacy',
    label: 'Privacy',
    title: 'Privacy Policy — Jiniax',
    description: 'How Jiniax collects, uses, shares and protects personal data on the website, in the builder and in payments, and how to reach us.',
  },
  refund: {
    path: '/refund',
    label: 'Refund and cancellation',
    title: 'Refund and Cancellation Policy — Jiniax',
    description: 'Cancel any time. Ask for a full refund within 14 days of any payment. How to request a refund and how long it takes to reach you.',
  },
  credits: {
    path: '/credits',
    label: 'How credits work',
    title: 'How Jiniax Credits Work — Daily, Monthly and Extra',
    description: 'How Jiniax credits work: daily build credits, monthly plan credits, extra credits, AI, Cloud and Connector credits, spend order, rollover and resets.',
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
    description: 'The terms for using Jiniax: accounts, plans and billing, payments through Razorpay and Paddle, acceptable use, ownership and liability.',
  },
} satisfies Record<string, PageMeta>;

export function ogSlug(path: string): string {
  return path === '/' ? 'home' : path.replace(/^\//, '').replace(/\//g, '__');
}
