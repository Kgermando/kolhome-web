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

/**
 * API_URL, sinon l'API Railway en ligne, sinon l'API locale.
 * Une adresse sans « http:// » est complétée (réseau privé de Railway : http) ; illisible, elle est ignorée.
 */
export function adresseApi(env: Environnement = process.env): string {
  const parDefaut = surRailway(env) ? API_RAILWAY : 'http://localhost:8090';
  const texte = env['API_URL']?.trim();
  if (!texte) {
    return parDefaut;
  }
  try {
    return sansBarreFinale(new URL(texte.includes('://') ? texte : `http://${texte}`).href);
  } catch {
    console.warn(`API_URL : adresse ignorée, illisible : ${texte}`);
    return parDefaut;
  }
}

/**
 * Adresses données dans SITE_URL. Plusieurs sont permises, séparées par des virgules :
 * la première est l'adresse officielle, les autres sont seulement acceptées.
 * Une adresse sans « https:// » est complétée ; une adresse illisible est ignorée.
 */
function adressesDonnees(env: Environnement): string[] {
  const adresses: string[] = [];
  for (const brute of (env['SITE_URL'] ?? '').split(',')) {
    const texte = brute.trim();
    if (!texte) {
      continue;
    }
    try {
      adresses.push(new URL(texte.includes('://') ? texte : `https://${texte}`).origin);
    } catch {
      console.warn(`SITE_URL : adresse ignorée, illisible : ${texte}`);
    }
  }
  return adresses;
}

/** Première adresse de SITE_URL, sinon l'adresse donnée par Railway au site, sinon l'adresse locale. */
export function adresseSite(env: Environnement = process.env): string {
  const [officielle] = adressesDonnees(env);
  if (officielle) {
    return officielle;
  }
  const domaine = env['RAILWAY_PUBLIC_DOMAIN'];
  return domaine ? `https://${domaine}` : 'http://localhost:4000';
}

/**
 * Noms de domaine sous lesquels Angular accepte de rendre les pages : ceux de SITE_URL,
 * celui donné par Railway, celui de son contrôle de santé et l'adresse locale.
 * NG_ALLOWED_HOSTS, si elle est définie, est lue par Angular et passe avant cette liste.
 */
export function hotesAutorises(env: Environnement = process.env): string[] {
  const hotes = [adresseSite(env), ...adressesDonnees(env)].map((a) => new URL(a).hostname);
  hotes.push('localhost', '127.0.0.1');
  if (env['RAILWAY_PUBLIC_DOMAIN']) {
    hotes.push(env['RAILWAY_PUBLIC_DOMAIN']);
  }
  if (surRailway(env)) {
    hotes.push('healthcheck.railway.app');
  }
  return [...new Set(hotes)];
}
