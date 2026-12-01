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
    out.push('## Pricing', '');
    out.push(
      'Free $0 (5 credits a day, up to 30 a month, "Built with Jiniax" badge); Starter $9 (36 credits a month + 10 bonus); Pro $19 (76 + 10 bonus, custom domain); Launch $39 (156 + 10 bonus, Launchpad spotlight 7 days, Android builds); Scale $59 (236 + 10 bonus, Launchpad spotlight 14 days, Android builds). Launchpad basics (showcase, launch, idea review, feedback) are free; paid plans have an ad-free builder and complimentary ad credits. One credit ≈ $0.25 of value; a task costs at least 0.5 credit, rounded up in 0.5 steps, at most 60.',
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
