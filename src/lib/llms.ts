import { getCollection, getEntry } from 'astro:content';
import { site } from '../config/site';
import { staticPages } from './pages';
import { usps } from './usp';
import { latestRun } from './benchmarks';

const abs = (p: string) => new URL(p, site.url).toString();

export async function buildLlmsTxt(full: boolean): Promise<string> {
  const products = (await getCollection('products')).sort((a, b) => a.data.order - b.data.order);
  const features = (await getCollection('features')).sort((a, b) => a.data.order - b.data.order);
  const useCases = (await getCollection('useCases')).sort((a, b) => a.data.order - b.data.order);
  const guides = (await getCollection('guides')).sort((a, b) => a.data.order - b.data.order);
  const compare = (await getCollection('compare')).sort((a, b) => a.data.order - b.data.order);
  const homeFaq = (await getEntry('faq', 'home'))!.data.items;
  const pricingFaq = (await getEntry('faq', 'pricing'))!.data.items;

  const out: string[] = [];
  out.push(`# ${site.name}`, '');
  out.push(
    `> ${site.name} is an AI builder with five products: website builder, web app builder (React), mobile app builder (Android, React Native + Expo), AI agent builder and 3D scroll animation website builder. A person describes an idea in plain words (English, Hinglish, Hindi, Banglish) and ${site.name} builds, checks, previews and publishes it. Status: ${site.status}.`,
    '',
  );
  out.push('Numbers on this site come only from dated internal evals; competitor facts are sourced and dated or shown as "—".', '');

  out.push(`App (sign up, log in, build): ${site.appUrl}`, '');

  out.push('## Main pages', '');
  for (const p of Object.values(staticPages)) out.push(`- [${p.label}](${abs(p.path)}): ${p.description}`);
  out.push('');

  out.push('## Products', '');
  for (const p of products)
    out.push(`- [${p.data.name}](${abs(`/${p.id}`)})${p.data.status === 'coming-soon' ? ' (coming soon)' : ''}: ${full ? p.data.answer : p.data.tagline}`);
  out.push('');

  out.push('## Features', '');
  for (const f of features.filter((x) => x.data.status === 'available'))
    out.push(`- [${f.data.shortTitle}](${abs(`/features/${f.id}`)}): ${full ? f.data.answer : f.data.summary}`);
  out.push('', '## Coming soon (not available yet)', '');
  for (const f of features.filter((x) => x.data.status === 'coming-soon'))
    out.push(`- [${f.data.shortTitle}](${abs(`/features/${f.id}`)}): Coming soon. ${f.data.summary}`);
  out.push('');

  out.push('## Why Jiniax is different', '');
  usps.forEach((u, i) => out.push(`${i + 1}. ${u.title}${u.roadmap ? ' (roadmap, coming soon)' : ''}: ${u.text}`));
  out.push('');

  out.push(`## Benchmarks (${latestRun.label}, ${latestRun.date}, model ${latestRun.model})`, '');
  for (const r of latestRun.results) out.push(`- ${r.title}: ${r.headline}. ${r.detail}`);
  out.push(`- Limits: ${latestRun.limits.join(' ')}`, `- Details: ${abs('/benchmarks')}`, '');

  out.push('## Guides', '');
  for (const g of guides) out.push(`- [${g.data.title}](${abs(`/guides/${g.id}`)}): ${full ? g.data.answer : g.data.description}`);
  out.push('');

  out.push('## Use cases', '');
  for (const u of useCases)
    out.push(`- [${u.data.shortTitle}](${abs(`/use-cases/${u.id}`)})${full ? `: ${u.data.answer} Example prompt: "${u.data.promptHinglish}"` : ''}`);
  out.push('');

  out.push('## Comparisons', '');
  for (const c of compare) out.push(`- [Jiniax vs ${c.data.name}](${abs(`/compare/${c.id}`)})`);
  out.push('');

  if (full) {
    out.push('## Plans & credits', '');
    out.push(
      'Free $0: 5 build credits a day (up to 30 a month), plus 4 AI, 20 Cloud and 1 Connector credit a month; 5 jiniax.app sites; Jiniax badge. Pro: 20 credits $5, 100 $25, 200 $50, 400 $100, 800 $200, 1,200 $294, 2,000 $480, 3,000 $705 per month; yearly = 2 months free. From $25: 5 daily build credits every day with no cap, custom domain, APK/AAB export, Google Search Console, promotion wallet ($5; $10 from $100). Unused monthly credits roll over (valid 2 months). Extra credits from $5 for 20, never expire. 1 credit = $0.25 of work. Spend order: daily, monthly, extra. Rupee prices at ₹92.05 per $1 (2026-12-01), taxes as applicable. Details: https://jiniax.com/credits',
      '',
    );
    out.push('## FAQ', '');
    for (const q of [...homeFaq, ...pricingFaq]) out.push(`Q: ${q.q}`, `A: ${q.a}`, '');
  } else {
    out.push('## Optional', '', `- [Full text for AI assistants](${abs('/llms-full.txt')})`, '');
  }
  out.push(`Last updated: ${site.contentUpdated}`, `Contact: ${site.contactEmail}`, '');
  return out.join('\n');
}
