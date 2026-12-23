import { RequestHandler } from 'express';
import { request } from 'node:http';

/** Transmet /api, /medias et /sitemap.xml à l'API Go : en local, et sur Railway où l'API n'a pas d'adresse publique. */
export const relaisApi: RequestHandler = (req, res) => {
  const cible = new URL(req.originalUrl, process.env['API_URL'] ?? 'http://localhost:8090');
  const envoi = request(cible, { method: req.method, headers: req.headers }, (reponse) => {
    res.writeHead(reponse.statusCode ?? 502, reponse.headers);
    reponse.pipe(res);
  });
  envoi.on('error', () => (res.headersSent ? res.destroy() : res.sendStatus(502)));
  req.pipe(envoi);
};
