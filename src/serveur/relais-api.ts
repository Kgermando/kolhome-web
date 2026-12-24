import { Request, RequestHandler } from 'express';
import { Readable } from 'node:stream';
import { adresseApi } from './configuration';

/**
 * En-têtes propres à chaque saut (ou recalculés) : jamais recopiés tels quels.
 * « host » en fait partie : l'API reçoit son propre nom, l'adresse du site part dans X-Forwarded-Host.
 */
const SAUT = new Set([
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
  'host',
  'content-length',
  'content-encoding',
  'accept-encoding',
  'x-real-ip',
  'x-forwarded-for',
  'x-forwarded-host',
  'x-forwarded-proto',
  'forwarded',
]);

/** IP du visiteur : la dernière de X-Forwarded-For, ajoutée par Railway, ne peut pas être inventée par le client. */
export function ipVisiteur(req: Pick<Request, 'headers' | 'socket'>): string {
  const transmis = String(req.headers['x-forwarded-for'] ?? '');
  return transmis.split(',').pop()?.trim() || req.socket.remoteAddress || '';
}

/** En-têtes envoyés à l'API. */
export function enTetesRelais(req: Pick<Request, 'headers' | 'socket' | 'protocol'>): Headers {
  const entetes = new Headers();
  for (const [cle, valeur] of Object.entries(req.headers)) {
    if (!SAUT.has(cle) && valeur !== undefined) {
      entetes.set(cle, Array.isArray(valeur) ? valeur.join(', ') : valeur);
    }
  }
  entetes.set('accept-encoding', 'identity');
  entetes.set('x-real-ip', ipVisiteur(req));
  entetes.set('x-forwarded-proto', String(req.headers['x-forwarded-proto'] ?? req.protocol));
  if (req.headers.host) {
    entetes.set('x-forwarded-host', req.headers.host);
  }
  return entetes;
}

/**
 * Transmet /api, /medias et /sitemap.xml à l'API Go (API_URL, voir adresseApi).
 * Délai de 60 s ; si l'API ne répond pas : 502 « API indisponible », et la cause dans le journal.
 */
export const relaisApi: RequestHandler = async (req, res) => {
  const avecCorps = req.method !== 'GET' && req.method !== 'HEAD';
  const cible = adresseApi() + req.originalUrl;
  try {
    const reponse = await fetch(cible, {
      method: req.method,
      headers: enTetesRelais(req),
      body: avecCorps ? (Readable.toWeb(req) as ReadableStream) : undefined,
      redirect: 'manual',
      signal: AbortSignal.timeout(60_000),
      // @ts-expect-error « duplex » est exigé par undici pour un corps envoyé en flux
      duplex: avecCorps ? 'half' : undefined,
    });
    res.status(reponse.status);
    reponse.headers.forEach((valeur, cle) => {
      if (!SAUT.has(cle) && cle !== 'set-cookie') {
        res.setHeader(cle, valeur);
      }
    });
    const cookies = reponse.headers.getSetCookie();
    if (cookies.length) {
      res.setHeader('Set-Cookie', cookies);
    }
    if (!reponse.body || req.method === 'HEAD') {
      res.end();
      return;
    }
    Readable.fromWeb(reponse.body as never).pipe(res);
  } catch (erreur) {
    console.error(`relais API : ${cible} injoignable (${erreur instanceof Error ? erreur.message : erreur})`);
    if (!res.headersSent) {
      res.status(502).type('text/plain').send('API indisponible');
    }
  }
};
