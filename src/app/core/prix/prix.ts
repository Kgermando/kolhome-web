import { formatNumber } from '@angular/common';

/** « 80 $ », ou « 45,50 $ » : le montant, l'espace insécable, puis le symbole, dans toutes les langues. */
export function formaterDollars(cents: number, locale: string): string {
  const decimales = cents % 100 === 0 ? '1.0-0' : '1.2-2';
  return `${formatNumber(cents / 100, locale, decimales)} $`;
}

/** « 185 451 FC » */
export function formaterFrancs(francs: number, locale: string): string {
  return `${formatNumber(francs, locale, '1.0-0')}\u00a0FC`;
}

/** Même arrondi que l'API : au franc supérieur. */
export function convertir(cents: number, tauxE4: number): number {
  return Math.ceil((cents * tauxE4) / 1_000_000);
}

/** « 80 $ / nuit » */
export function prixParNuit(cents: number, locale: string): string {
  return parNuit(formaterDollars(cents, locale));
}

export function parNuit(montant: string): string {
  return $localize`:@@prix.nuit:${montant}:montant: / nuit`;
}
