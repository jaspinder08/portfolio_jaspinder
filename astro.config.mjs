import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Pages stay static; only routes that opt out of prerendering (src/pages/api/contact.ts) run as a Vercel function.
export default defineConfig({
  site: 'https://portfolio-jaspinder.vercel.app',
  adapter: vercel(),
  // Astro blocks form posts whose Origin differs from the site's own address. Behind Vercel it only trusts the real
  // address if the host is listed here; without this every contact form submission is rejected with a 403.
  // Add your own domain here too if you connect one.
  security: {
    allowedDomains: [
      { protocol: 'https', hostname: 'portfolio-jaspinder.vercel.app' },
      { protocol: 'https', hostname: '*.vercel.app' }, // preview deployments
    ],
  },
});
