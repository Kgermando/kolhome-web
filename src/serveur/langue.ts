import { RequestHandler } from 'express';
import { COOKIE_LANGUE, LANGUES, LANGUE_PAR_DEFAUT } from '../app/core/langue/langues';

const LISTE = LANGUES.map((l) => l.code);
const CODES = LISTE.join('|');
const COOKIE = new RegExp(`(?:^|;\\s*)${COOKIE_LANGUE}=(${CODES})(?:;|$)`);
const ACCUEIL_SANS_BARRE = new RegExp(`^/(?:${CODES})$`);
const AVEC_LANGUE = new RegExp(`^/(?:${CODES})(?:/|$)`);

/** « / » : le choix gardé par le client, sinon la langue du navigateur, sinon le français. */
export const racine: RequestHandler = (req, res) => {
  const choix = COOKIE.exec(req.headers.cookie ?? '')?.[1];
  res.vary('Cookie').vary('Accept-Language');
  res.redirect(302, `/${choix || req.acceptsLanguages(LISTE) || LANGUE_PAR_DEFAUT}/`);
};

/** /fr mène à /fr/ : une seule adresse, et la seule que le service worker sait ouvrir hors connexion. */
export const accueilAvecBarre: RequestHandler = (req, res, next) => {
  if (!ACCUEIL_SANS_BARRE.test(req.path)) {
    next();
    return;
  }
  res.redirect(301, `${req.path}/${req.originalUrl.slice(req.path.length)}`);
};

/** Une adresse sans langue (/logements) mène à sa version française. */
export const versLangueParDefaut: RequestHandler = (req, res, next) => {
  if (req.method !== 'GET' || AVEC_LANGUE.test(req.path) || req.path.includes('.')) {
    next();
    return;
  }
  res.redirect(301, `/${LANGUE_PAR_DEFAUT}${req.originalUrl}`);
};
