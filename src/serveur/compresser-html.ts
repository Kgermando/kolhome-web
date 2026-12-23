import { encodageAccepte } from './compresses';

/** Compresse en gzip les pages rendues par le serveur (environ 4 fois plus légères sur le réseau). */
export function compresserPage(reponse: Response, accepte: string | undefined): Response {
  const type = reponse.headers.get('content-type') ?? '';
  if (!reponse.body || !type.startsWith('text/html') || !encodageAccepte(accepte)) {
    return reponse;
  }
  const entetes = new Headers(reponse.headers);
  entetes.set('Content-Encoding', 'gzip');
  entetes.append('Vary', 'Accept-Encoding');
  entetes.delete('Content-Length');
  return new Response(reponse.body.pipeThrough(new CompressionStream('gzip')), {
    status: reponse.status,
    statusText: reponse.statusText,
    headers: entetes,
  });
}
