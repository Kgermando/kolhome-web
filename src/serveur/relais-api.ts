import { RequestHandler } from 'express';
import { IncomingHttpHeaders, request as requeteHttp } from 'node:http';
import { request as requeteHttps } from 'node:https';
import { adresseApi } from './configuration';

/**
 * En-têtes envoyés à l'API : « host » devient celui de l'API, sinon l'hébergeur
 * (Railway) renverrait la requête vers le site. L'adresse du site reste dans X-Forwarded-Host.
 */
export function enTetesRelais(entree: IncomingHttpHeaders, cible: URL): IncomingHttpHeaders {
  return { ...entree, host: cible.host, 'x-forwarded-host': entree['x-forwarded-host'] ?? entree.host };
}

/**
 * Transmet /api, /medias et /sitemap.xml à l'API Go (voir adresseApi), en http ou en https.
 */
export const relaisApi: RequestHandler = (req, res) => {
  const cible = new URL(req.originalUrl, adresseApi());
  const envoyer = cible.protocol === 'https:' ? requeteHttps : requeteHttp;
  const envoi = envoyer(cible, { method: req.method, headers: enTetesRelais(req.headers, cible) }, (reponse) => {
    res.writeHead(reponse.statusCode ?? 502, reponse.headers);
    reponse.pipe(res);
  });
  envoi.on('error', () => (res.headersSent ? res.destroy() : res.sendStatus(502)));
  req.pipe(envoi);
};
