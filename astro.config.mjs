import { defineConfig } from 'astro/config';

// Netlify sets URL to the site's main address (the custom domain once connected).
// For a local build that will be uploaded by hand: SITE_URL=https://domain npm run build
export default defineConfig({
  site: process.env.SITE_URL ?? process.env.URL,
});
