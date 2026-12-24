import { RequestHandler } from 'express';
import { adresseSite } from './configuration';

/** Les espaces privés ne sont pas bloqués ici : Google doit pouvoir y lire leur « noindex ». */
export const robots: RequestHandler = (_req, res) => {
  const site = adresseSite();
  res.type('text/plain').send(`User-agent: *\nDisallow: /api/\n\nSitemap: ${site}/sitemap.xml\n`);
};
