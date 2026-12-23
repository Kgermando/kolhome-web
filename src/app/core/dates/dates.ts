/** Dates au format AAAA-MM-JJ. Les calculs se font en UTC pour ne jamais décaler d'un jour. */
export type Jour = string;

export interface Periode {
  /** Première nuit. */
  debut: Jour;
  /** Jour du départ, dont la nuit reste libre. */
  fin: Jour;
}

const UN_JOUR = 86_400_000;

export function ajouterJours(jour: Jour, nombre: number): Jour {
  return versJour(Date.parse(jour) + nombre * UN_JOUR);
}

function versJour(ms: number): Jour {
  return new Date(ms).toISOString().slice(0, 10);
}

/** La date du jour à Kolwezi, quel que soit le fuseau du téléphone. */
export function aujourdhui(): Jour {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Lubumbashi',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

export function nuitPrise(jour: Jour, occupees: readonly Periode[]): boolean {
  return occupees.some((p) => p.debut <= jour && jour < p.fin);
}

/** Vrai si toutes les nuits de l'arrivée au départ sont libres. */
export function sejourLibre(arrivee: Jour, depart: Jour, occupees: readonly Periode[]): boolean {
  return depart > arrivee && !occupees.some((p) => p.debut < depart && arrivee < p.fin);
}

/** Les jours d'un mois « AAAA-MM », et le nombre de cases vides avant le premier (semaine du lundi). */
export function joursDuMois(mois: string): { vides: number; jours: Jour[] } {
  const premier = `${mois}-01`;
  const jours: Jour[] = [];
  for (let j = premier; j.startsWith(mois); j = ajouterJours(j, 1)) {
    jours.push(j);
  }
  return { vides: (new Date(premier).getUTCDay() + 6) % 7, jours };
}

export function moisSuivant(mois: string, sens: 1 | -1): string {
  const [annee, numero] = mois.split('-').map(Number);
  return versJour(Date.UTC(annee, numero - 1 + sens, 1)).slice(0, 7);
}
