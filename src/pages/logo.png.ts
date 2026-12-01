/** 512×512 brand logo (Organization schema, apple-touch-icon). Generated at build. */
import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { site } from '../config/site';

const bold = readFileSync(join(process.cwd(), 'node_modules/@fontsource/inter/files/inter-latin-800-normal.woff'));

export const GET: APIRoute = async () => {
  const svg = await satori(
    {
      type: 'div',
      props: {
        style: { width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#2563eb', borderRadius: 96, color: '#fff', fontSize: 320, fontWeight: 800, fontFamily: 'Inter' },
        children: site.name.charAt(0),
      },
    } as never,
    { width: 512, height: 512, fonts: [{ name: 'Inter', data: bold, weight: 800, style: 'normal' }] },
  );
  return new Response(new Uint8Array(new Resvg(svg).render().asPng()), { headers: { 'Content-Type': 'image/png' } });
};
