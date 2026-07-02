import type { APIRoute } from 'astro';

// Root sitemap. Lists the profile home and points at the portfolio's own sitemap so a
// crawler entering at the domain root can discover both properties.
const SITE = import.meta.env.SITE ?? 'https://davidjcrawford.github.io';
const PORTFOLIO = `${SITE}/Portfolio/`;

export const GET: APIRoute = async () => {
  const urls = [`${SITE}/`, PORTFOLIO];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
