import { StatutAnnonce } from './gestion';

/** Libellés des espaces de gestion, traduits en anglais et en swahili. */
export const STATUTS_ANNONCE: Record<StatutAnnonce, string> = {
  brouillon: $localize`:@@gestion.libelles.brouillon:Brouillon`,
  soumis: $localize`:@@gestion.libelles.verifier:À vérifier`,
  publie: $localize`:@@gestion.libelles.en-ligne:En ligne`,
  suspendu: $localize`:@@gestion.libelles.suspendue:Suspendue`,
  archive: $localize`:@@gestion.libelles.archivee:Archivée`,
};

export const MOTIFS_REMBOURSEMENT: Record<string, string> = {
  annulation_client: $localize`:@@gestion.libelles.annulee-par-client:Annulée par le client`,
  annulation_kolhome: $localize`:@@gestion.libelles.annulee-par-kolhome:Annulée par KolHome`,
  dates_reprises: $localize`:@@gestion.libelles.paye-apres-fin-delai:Payé après la fin du délai, dates reprises`,
};

export const OPERATEURS: Record<string, string> = {
  mpesa: 'M-Pesa',
  airtel: 'Airtel Money',
  orange: 'Orange Money',
};

export const ROLES: Record<string, string> = {
  client: $localize`:@@gestion.libelles.client:Client`,
  proprietaire: $localize`:@@gestion.libelles.proprietaire:Propriétaire`,
  equipe: $localize`:@@gestion.libelles.equipe-kolhome:Équipe KolHome`,
  admin: $localize`:@@gestion.libelles.admin:Admin`,
};

/** Date et heure d'un paiement : « 3 janv. à 14:05 ». */
export const FORMAT_DATE_HEURE = $localize`:@@gestion.format-date-heure:d MMM 'à' HH:mm`;

/** État d'un paiement déclaré, vu par l'équipe. */
export const ETATS_PAIEMENT: Record<string, string> = {
  confirme: $localize`:@@gestion.paiement-recu:Reçu`,
  rejete: $localize`:@@gestion.paiement-rejete:Rejeté`,
  a_verifier: $localize`:@@gestion.paiement-a-verifier:À vérifier`,
};

export const ETATS_REMBOURSEMENT: Record<string, string> = {
  fait: $localize`:@@gestion.remboursement-fait:fait`,
  a_faire: $localize`:@@gestion.remboursement-a-faire:à faire`,
};

export const ETATS_TAUX: Record<string, string> = {
  valide: $localize`:@@gestion.taux-applique:appliqué`,
  suspect: $localize`:@@gestion.taux-a-valider:à valider`,
  refuse: $localize`:@@gestion.taux-refuse:refusé`,
};

/** « 15 % » pour 1500 points de base. */
export function pourcentage(bps: number): string {
  return `${(bps / 100).toLocaleString('fr-FR')} %`;
}
