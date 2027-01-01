import type { APIRoute } from 'astro';

// Every page in this folder enters the sitemap by itself; only the error page stays out.
const pages = Object.keys(import.meta.glob('./**/*.astro'))
  .map((file) => file.replace(/^\.\//, '').replace(/\.astro$/, '').replace(/(^|\/)index$/, '$1'))
  .filter((path) => path !== '404')
  .map((path) => (path && !path.endsWith('/') ? `${path}/` : path));

export const GET: APIRoute = ({ site }) => {
  const urls = site ? pages.map((path) => `  <url><loc>${new URL(path, site)}</loc></url>`) : [];
  const xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>', ''];
  return new Response(xml.join('\n'), { headers: { 'Content-Type': 'application/xml' } });
};
