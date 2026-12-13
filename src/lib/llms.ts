import { getCollection, getEntry } from 'astro:content';
import { site } from '../config/site';
import { staticPages } from './pages';
import { usps } from './usp';
import { latestRun } from './benchmarks';
import { plans, topUps, pricingFaq } from './pricing';

const abs = (p: string) => new URL(p, site.url).toString();

export async function buildLlmsTxt(full: boolean): Promise<string> {
  const products = (await getCollection('products')).sort((a, b) => a.data.order - b.data.order);
  const features = (await getCollection('features')).sort((a, b) => a.data.order - b.data.order);
  const useCases = (await getCollection('useCases')).sort((a, b) => a.data.order - b.data.order);
  const guides = (await getCollection('guides')).sort((a, b) => a.data.order - b.data.order);
  const compare = (await getCollection('compare')).sort((a, b) => a.data.order - b.data.order);
  const homeFaq = (await getEntry('faq', 'home'))!.data.items;
  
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
    out.push(`- [${p.data.name}](${abs(`/${p.id}`)}): ${full ? p.data.answer : p.data.tagline}`);
  out.push('');

  out.push('## Features', '');
  for (const f of features.filter((x) => x.data.status === 'available'))
    out.push(`- [${f.data.shortTitle}](${abs(`/features/${f.id}`)}): ${full ? f.data.answer : f.data.summary}`);
  out.push('');

  out.push('## Why Jiniax is different', '');
  usps.forEach((u, i) => out.push(`${i + 1}. ${u.title}${u.roadmap ? ' (roadmap)' : ''}: ${u.text}`));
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
    out.push('## Plans & Sparks (India, rupees)', '');
    out.push(
      'Plans are one-time 30-day passes. There is no auto-renew, no subscription and nothing to cancel. ' +
        plans.map((p) => `${p.name} ${p.price}${p.id === 'free' ? '' : ' for 30 days'} (${p.sparks}): ${p.items.join('; ')}`).join('. ') +
        '. Top-up Sparks: ' + topUps.map((t) => `${t.sparks} for ${t.price}`).join(', ') + '. ' +
        'Sparks from a plan last 2 months, from a top-up 12 months, free daily Sparks that day only. Order of use: daily, plan, top-up. ' +
        'Full refund within 7 days of payment if none of that purchase\'s Sparks were used (App → Account → Billing history → Request refund). ' +
        'GST: see https://jiniax.com/pricing#gst. Details: https://jiniax.com/sparks and https://jiniax.com/pricing-policy',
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
