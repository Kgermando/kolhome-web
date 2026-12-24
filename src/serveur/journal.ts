import { RequestHandler } from 'express';

/** Données d'une requête terminée, écrites sur une ligne par le journal. */
export interface Passage {
  methode: string;
  chemin: string;
  statut: number;
  dureeMs: number;
  ip: string;
}

/** Même forme que le journal de l'API (clé=valeur) pour lire les deux consoles de la même façon. */
export function ligneJournal(p: Passage, date = new Date()): string {
  const niveau = p.statut >= 500 ? 'ERROR' : p.statut >= 400 ? 'WARN' : 'INFO';
  const chemin = /\s/.test(p.chemin) ? JSON.stringify(p.chemin) : p.chemin;
  return (
    `time=${date.toISOString()} level=${niveau} msg=requête methode=${p.methode} ` +
    `chemin=${chemin} statut=${p.statut} duree=${Math.round(p.dureeMs)}ms ip=${p.ip}`
  );
}

/**
 * Une ligne par requête servie par le site : pages, fichiers et relais vers l'API.
 * Les paramètres après « ? » ne sont pas écrits (jeton de connexion Google, recherches).
 */
export const journal: RequestHandler = (req, res, next) => {
  const debut = performance.now();
  res.on('finish', () => {
    const transmis = req.headers['x-forwarded-for'];
    const premiere = (Array.isArray(transmis) ? transmis[0] : transmis)?.split(',')[0]?.trim();
    console.log(
      ligneJournal({
        methode: req.method,
        chemin: req.originalUrl.split('?')[0],
        statut: res.statusCode,
        dureeMs: performance.now() - debut,
        ip: premiere || req.socket.remoteAddress || '-',
      }),
    );
  });
  next();
};
