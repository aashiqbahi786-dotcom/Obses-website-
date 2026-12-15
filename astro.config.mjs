// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { appendFileSync } from 'node:fs';
import { site } from './src/config/site.ts';

/** Pre-launch: add `X-Robots-Tag: noindex` to every response via dist/_headers. */
/** @type {import('astro').AstroIntegration} */
const prelaunchHeaders = {
  name: 'prelaunch-noindex-header',
  hooks: {
    'astro:build:done': ({ dir }) => {
      // The temporary workers.dev address is always noindex (it duplicates the real domain).
      appendFileSync(new URL('_headers', dir), `\n# Temporary address: never index.\nhttps://${site.tempHost}/*\n  X-Robots-Tag: noindex\n`);
      if (!site.prelaunch) return;
      appendFileSync(new URL('_headers', dir), '\n# Pre-launch (site.prelaunch = true): keep every address out of search results.\n/*\n  X-Robots-Tag: noindex\n');
    },
  },
};

export default defineConfig({
  site: site.url,
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  // Old feature URLs → product pages (keeps links and search results working).
  redirects: {
    '/features/ai-website-builder': '/website-builder',
    '/features/ai-web-app-builder': '/web-app-builder',
    '/features/android-app-builder': '/mobile-app-builder',
    '/features/ai-agents': '/ai-agent-builder',
    '/features/premium-3d-storytelling-websites': '/3d-website-builder',
    '/why-obsess': '/why-jiniax',
    '/credits': '/sparks',
    '/features/credit-estimate-before-every-task': '/features/spark-estimate-before-every-task',
    '/features/obsess-ai-for-apps': '/features/jiniax-ai-for-apps',
  },
  integrations: [
    mdx(),
    prelaunchHeaders,
    sitemap({ lastmod: new Date(site.contentUpdated), filter: (page) => !page.includes('/404') && !/\/contact$/.test(page) && !/\/features\/(ai-website-builder|ai-web-app-builder|android-app-builder|ai-agents|premium-3d-storytelling-websites|obsess-ai-for-apps|credit-estimate-before-every-task)$/.test(page) && !/\/(why-obsess|credits)$/.test(page) }),
  ],
  // Cast: @tailwindcss/vite is typed against a newer Vite than Astro 5 bundles; works at runtime.
  vite: { plugins: [/** @type {any} */ (tailwindcss())] },
});
