import { RequestHandler } from 'express';
import { existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

const TYPES: Record<string, string> = {
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

/** Encodage choisi d'après Accept-Encoding : Brotli d'abord, gzip ensuite. */
export function encodageAccepte(accepte: string | undefined): 'br' | 'gzip' | null {
  const liste = (accepte ?? '').toLowerCase();
  if (/\bbr\b/.test(liste)) {
    return 'br';
  }
  return /\bgzip\b/.test(liste) ? 'gzip' : null;
}

/**
 * Sert les fichiers précompressés par outils/compresser.mjs : main.js passe de 380 ko à environ 95 ko.
 * À placer juste avant les fichiers statiques, qui envoient ensuite le .br ou le .gz.
 */
export function versionsCompressees(dossier: string): RequestHandler {
  const connus = new Map<string, boolean>();
  const existe = (chemin: string) => {
    if (!connus.has(chemin)) {
      connus.set(chemin, existsSync(chemin));
    }
    return connus.get(chemin)!;
  };
  return (req, res, next) => {
    const type = TYPES[extname(req.path)];
    const encodage = encodageAccepte(req.headers['accept-encoding']);
    if ((req.method !== 'GET' && req.method !== 'HEAD') || !type || !encodage) {
      return next();
    }
    const suffixe = encodage === 'br' ? '.br' : '.gz';
    const fichier = normalize(join(dossier, decodeURIComponent(req.path)));
    if (!fichier.startsWith(dossier) || !existe(fichier + suffixe)) {
      return next();
    }
    res.setHeader('Content-Type', type);
    res.setHeader('Content-Encoding', encodage);
    res.setHeader('Vary', 'Accept-Encoding');
    req.url = req.path + suffixe + (req.url.slice(req.path.length) ?? '');
    next();
  };
}
