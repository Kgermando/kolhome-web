/** Codes attendus par l'API dans ?prix=. */
export const TRANCHES_PRIX = [
  { code: null, libelle: $localize`:@@prix.tous:Tous les prix` },
  { code: 'jusqu-a-50', libelle: $localize`:@@prix.50:Jusqu'à 50 $` },
  { code: '50-a-100', libelle: $localize`:@@prix.50-100:50 à 100 $` },
  { code: '100-a-150', libelle: $localize`:@@prix.100-150:100 à 150 $` },
  { code: 'plus-de-150', libelle: $localize`:@@prix.150:Plus de 150 $` },
] as const;
