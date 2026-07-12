import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://getstorebuilt.com',
  trailingSlash: 'always',        // matches the blueprint slugs: /shopify-migration/
  integrations: [
    tailwind(),
    sitemap({
      filter: (page) => !page.includes('/thank-you/'), // exclude conversion pages
    }),
  ],
  build: { inlineStylesheets: 'auto' },
});
