import { site } from '../config/site';

const abs = (path: string) => new URL(path, site.url).toString();

export const organization = () => ({
  '@type': 'Organization',
  '@id': abs('/#organization'),
  name: site.name,
  url: site.url,
  email: site.contactEmail,
  ...(site.logo ? { logo: { '@type': 'ImageObject', url: abs(site.logo), width: 512, height: 512 } } : {}),
  description: site.tagline,
  ...(site.social.length ? { sameAs: site.social.map((s) => s.url) } : {}),
});

export const website = () => ({
  '@type': 'WebSite',
  '@id': abs('/#website'),
  name: site.name,
  url: site.url,
  publisher: { '@id': abs('/#organization') },
  inLanguage: 'en',
});

/** Plans from /pricing (INR, one-time 30-day passes). */
const offers = {
  '@type': 'AggregateOffer',
  priceCurrency: 'INR',
  lowPrice: '0',
  highPrice: '4999',
  offerCount: 4,
  url: abs('/pricing'),
};

export const softwareApplication = (description: string, name: string = site.name, path = '/') => ({
  '@type': 'SoftwareApplication',
  name: name === site.name ? name : `${site.name} ${name}`,
  url: abs(path),
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web, Android',
  description,
  inLanguage: 'en',
  installUrl: site.appUrl,
  offers,
  publisher: { '@id': abs('/#organization') },
});

/** Per-page node: freshness (dateModified) and links to site/org for AI and search engines. */
export const webPage = (p: { path: string; title: string; description: string; image: string }) => ({
  '@type': 'WebPage',
  '@id': abs(p.path) + '#webpage',
  url: abs(p.path),
  name: p.title,
  description: p.description,
  inLanguage: 'en',
  isPartOf: { '@id': abs('/#website') },
  about: { '@id': abs('/#organization') },
  primaryImageOfPage: { '@type': 'ImageObject', url: p.image },
  dateModified: site.contentUpdated,
});

export const faqPage = (items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({
    '@type': 'Question',
    name: i.q,
    acceptedAnswer: { '@type': 'Answer', text: i.a },
  })),
});

export const breadcrumbList = (crumbs: { label: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.label,
    item: abs(c.path),
  })),
});

/** Guide article (HowTo-style steps live in the HTML as an ordered list). */
export const article = (p: { path: string; title: string; description: string; image: string; dateModified?: string }) => ({
  '@type': 'Article',
  '@id': abs(p.path) + '#article',
  headline: p.title,
  description: p.description,
  image: p.image,
  inLanguage: 'en',
  datePublished: site.contentUpdated,
  dateModified: p.dateModified ?? site.contentUpdated,
  author: { '@id': abs('/#organization') },
  publisher: { '@id': abs('/#organization') },
  mainEntityOfPage: { '@id': abs(p.path) + '#webpage' },
});

export const graph = (nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
