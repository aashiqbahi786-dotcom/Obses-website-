/** One generated Open Graph image (1200×630 PNG) per page, at build time. */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { site } from '../../config/site';
import { staticPages, ogSlug } from '../../lib/pages';

const fontDir = join(process.cwd(), 'node_modules/@fontsource/inter/files');
const regular = readFileSync(join(fontDir, 'inter-latin-400-normal.woff'));
const bold = readFileSync(join(process.cwd(), 'node_modules/@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-800-normal.woff'));
const mark = 'data:image/svg+xml;base64,' + Buffer.from(readFileSync(join(process.cwd(), 'public/favicon.svg'))).toString('base64');

export const getStaticPaths: GetStaticPaths = async () => {
  const pages: { path: string; title: string; kicker: string }[] = [
    ...Object.values(staticPages).map((p) => ({ path: p.path, title: p.title.split(' — ')[0], kicker: p.label })),
    { path: '/404', title: 'Page not found', kicker: '404' },
  ];
  for (const p of await getCollection('products')) pages.push({ path: `/${p.id}`, title: p.data.name, kicker: 'Product' });
  for (const f of await getCollection('features'))
    pages.push({ path: `/features/${f.id}`, title: f.data.title, kicker: f.data.status === 'coming-soon' ? 'Coming soon' : 'Feature' });
  for (const g of await getCollection('guides')) pages.push({ path: `/guides/${g.id}`, title: g.data.shortTitle, kicker: 'Guide' });
  for (const u of await getCollection('useCases')) pages.push({ path: `/use-cases/${u.id}`, title: u.data.title, kicker: 'Use case' });
  for (const c of await getCollection('compare')) pages.push({ path: `/compare/${c.id}`, title: `Jiniax vs ${c.data.name}`, kicker: 'Compare' });
  return pages.map((p) => ({ params: { slug: ogSlug(p.path) }, props: p }));
};

const h = (type: string, style: Record<string, unknown>, children?: unknown) => ({ type, props: { style, children } });

export const GET: APIRoute = async ({ props }) => {
  const { title, kicker } = props as { title: string; kicker: string };
  const svg = await satori(
    h('div', { width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#F7F4EE', color: '#1B1820', fontFamily: 'Inter' }, [
      h('div', { display: 'flex', alignItems: 'center', gap: 18 }, [
        { type: 'img', props: { src: mark, width: 64, height: 64 } },
        h('div', { fontSize: 44, fontWeight: 800, fontFamily: 'Bricolage', letterSpacing: -1 }, site.name.toLowerCase()),
      ]),
      h('div', { display: 'flex', flexDirection: 'column', gap: 22 }, [
        h('div', { display: 'flex' }, [h('div', { fontSize: 26, color: '#1B1820', background: '#F5B841', borderRadius: 999, padding: '6px 20px' }, kicker)]),
        h('div', { fontSize: title.length > 40 ? 64 : 78, fontWeight: 800, lineHeight: 1.05, fontFamily: 'Bricolage', letterSpacing: -2 }, title),
      ]),
      h('div', { fontSize: 28, color: '#5E5765' }, 'Build · Launch · Grow — jiniax.com'),
    ]) as never,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Inter', data: regular, weight: 400, style: 'normal' },
        { name: 'Bricolage', data: bold, weight: 800, style: 'normal' },
      ],
    },
  );
  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
