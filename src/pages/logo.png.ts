/** 512×512 brand mark (Organization schema, apple-touch-icon), rendered from public/favicon.svg at build. */
import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';

export const GET: APIRoute = () => {
  const svg = readFileSync(join(process.cwd(), 'public/favicon.svg'), 'utf8');
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 512 } }).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
