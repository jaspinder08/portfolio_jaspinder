import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Pages stay static; only routes that opt out of prerendering (src/pages/api/contact.ts) run as a Vercel function.
export default defineConfig({
  site: 'https://portfolio-jaspinder.vercel.app',
  adapter: vercel(),
});
