/**
 * Réglages du serveur du site, lus dans les variables d'environnement (fichier .env en local,
 * chargé par charger-env.ts ; variables du service sur Railway, toujours prioritaires).
 * Les noms de domaine autorisés ne sont pas ici : Angular lit lui-même NG_ALLOWED_HOSTS.
 */
type Environnement = Record<string, string | undefined>;

/** Port de l'API Go, ajouté quand API_URL ne donne qu'un nom de machine (ex. kolhome-api.railway.internal). */
const PORT_API = '8090';

/**
 * Adresse de l'API Go, normalisée : `kolhome-api.railway.internal`, `kolhome-api.railway.internal:8090`
 * et `http://kolhome-api.railway.internal:8090/` donnent tous `http://kolhome-api.railway.internal:8090`.
 * Sans protocole : http pour une machine privée (localhost, *.internal, nom sans point), https sinon.
 * Une machine privée en http sans port reçoit le port de l'API ; une adresse publique garde 80/443.
 */
export function adresseApi(env: Environnement = process.env): string {
  const brute = env['API_URL']?.trim();
  if (!brute) {
    return `http://localhost:${PORT_API}`;
  }
  const avecProtocole = /^https?:\/\//i.test(brute);
  const hote = brute.replace(/^https?:\/\//i, '').replace(/\/.*$/, '');
  const nom = hote.replace(/:\d+$/, '');
  const avecPort = hote !== nom;
  const privee = nom === 'localhost' || nom.endsWith('.internal') || !nom.includes('.');
  const protocole = avecProtocole ? brute.slice(0, brute.indexOf('://')).toLowerCase() : privee ? 'http' : 'https';
  const port = !avecPort && protocole === 'http' && privee ? `:${PORT_API}` : '';
  return `${protocole}://${hote}${port}`;
}

/**
 * Adresse publique du site (liens partagés, plan du site, liens entre langues), sans barre finale.
 * SITE_URL peut en donner plusieurs, séparées par des virgules (même valeur que sur l'API) :
 * la première est l'adresse officielle.
 */
export function adresseSite(env: Environnement = process.env): string {
  const premiere = env['SITE_URL']?.split(',')[0]?.trim();
  return premiere ? premiere.replace(/\/+$/, '') : 'http://localhost:4000';
}

/** Port d'écoute du site. Railway donne le sien dans PORT. */
export function portSite(env: Environnement = process.env): string {
  return env['PORT']?.trim() || '4000';
}
