/**
 * Réglages du serveur du site. Les valeurs viennent du fichier .env (voir charger-env.ts)
 * ou des variables de l'hébergeur ; sans elles, elles sont remplies automatiquement.
 */
type Environnement = Record<string, string | undefined>;

/** Adresse publique de l'API sur Railway, utilisée quand API_URL n'est pas définie. */
const API_RAILWAY = 'https://kolhome-api-production.up.railway.app';

function surRailway(env: Environnement): boolean {
  return Boolean(env['RAILWAY_ENVIRONMENT_NAME'] ?? env['RAILWAY_PUBLIC_DOMAIN']);
}

function sansBarreFinale(adresse: string): string {
  return adresse.replace(/\/+$/, '');
}

/** API_URL, sinon l'API Railway en ligne, sinon l'API locale. */
export function adresseApi(env: Environnement = process.env): string {
  return sansBarreFinale(env['API_URL'] || (surRailway(env) ? API_RAILWAY : 'http://localhost:8090'));
}

/** SITE_URL, sinon l'adresse donnée par Railway au site, sinon l'adresse locale. */
export function adresseSite(env: Environnement = process.env): string {
  if (env['SITE_URL']) {
    return sansBarreFinale(env['SITE_URL']);
  }
  const domaine = env['RAILWAY_PUBLIC_DOMAIN'];
  return domaine ? `https://${domaine}` : 'http://localhost:4000';
}

/**
 * Noms de domaine sous lesquels Angular accepte de rendre les pages : celui du site,
 * celui donné par Railway, celui de son contrôle de santé et l'adresse locale.
 * NG_ALLOWED_HOSTS, si elle est définie, est lue par Angular et passe avant cette liste.
 */
export function hotesAutorises(env: Environnement = process.env): string[] {
  const hotes = [new URL(adresseSite(env)).hostname, 'localhost', '127.0.0.1'];
  if (env['RAILWAY_PUBLIC_DOMAIN']) {
    hotes.push(env['RAILWAY_PUBLIC_DOMAIN']);
  }
  if (surRailway(env)) {
    hotes.push('healthcheck.railway.app');
  }
  return [...new Set(hotes)];
}
