import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://waterheaterrepairrocklin.com',
  trailingSlash: 'never',
  integrations: [sitemap({ lastmod: new Date() })],
  build: { format: 'file', inlineStylesheets: 'auto' },
  compressHTML: true,
  // allow tunnelled hosts (localhost.run / ngrok) when previewing remotely
  vite: { preview: { allowedHosts: true }, server: { allowedHosts: true } },
});
