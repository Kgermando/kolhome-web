import express, { RequestHandler } from 'express';

const FICHIER_AVEC_EMPREINTE = /(-[\w-]{8}\.(js|css)|-v\d+\.woff2)$/;
const TOUJOURS_VERIFIER =
  /(ngsw\.json|\.html|\.webmanifest|ngsw-worker\.js|safety-worker\.js|worker-basic\.min\.js)$/;

/** Fichiers statiques : un an pour ceux dont le nom change à chaque version, jamais figé pour la PWA. */
export function fichiersStatiques(dossier: string): RequestHandler {
  return express.static(dossier, {
    index: false,
    redirect: false,
    setHeaders: (res, chemin) => {
      res.setHeader('Cache-Control', dureeDeCache(chemin.replace(/\.(br|gz)$/, '')));
    },
  });
}

export function dureeDeCache(chemin: string): string {
  if (FICHIER_AVEC_EMPREINTE.test(chemin)) {
    return 'public, max-age=31536000, immutable';
  }
  return TOUJOURS_VERIFIER.test(chemin) ? 'no-cache' : 'public, max-age=86400';
}
