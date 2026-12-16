// Builds /robots.txt: tells search engines they may read every page,
// and where the sitemap is. The address comes from `site` in astro.config.mjs.
import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const sitemapUrl = new URL("/sitemap-index.xml", site).href;
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`);
};
