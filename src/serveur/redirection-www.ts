import { RequestHandler } from 'express';

/** « www.kolhome-drc.com » renvoie (301) vers « kolhome-drc.com » : une seule adresse pour Google et la session. */
export const sansWww: RequestHandler = (req, res, next) => {
  const hote = (req.headers.host ?? '').toLowerCase().split(':')[0];
  if (hote.startsWith('www.') && hote.length > 4) {
    res.redirect(301, `https://${hote.slice(4)}${req.originalUrl}`);
    return;
  }
  next();
};
