import { RequestHandler } from 'express';

/** Les espaces privés ne sont pas bloqués ici : Google doit pouvoir y lire leur « noindex ». */
export const robots: RequestHandler = (_req, res) => {
  const site = process.env['SITE_URL'] ?? 'http://localhost:4000';
  res.type('text/plain').send(`User-agent: *\nDisallow: /api/\n\nSitemap: ${site}/sitemap.xml\n`);
};
