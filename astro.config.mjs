// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `site` feeds the canonical links, the share-card URLs, the structured data and the sitemap.
// maliksohaib.com is live and the vercel.app address now redirects to it, so it is the one address.
// SITE_URL overrides it (a preview or a local build that wants its own).
const site = process.env.SITE_URL ?? 'https://maliksohaib.com';

export default defineConfig({
  site,
  integrations: [sitemap()],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  build: { inlineStylesheets: 'auto' },
});
