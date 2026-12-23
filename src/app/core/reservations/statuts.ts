import { StatutReservation, TypePaiement } from '../api/reservation';

export const STATUTS: Record<StatutReservation, string> = {
  attente_acompte: $localize`:@@statut.attente:En attente de paiement`,
  acompte_a_verifier: $localize`:@@statut.verification:Paiement en vérification`,
  confirmee: $localize`:@@statut.confirmee:Confirmée`,
  annulee: $localize`:@@statut.annulee:Annulée`,
  expiree: $localize`:@@statut.expiree:Expirée`,
  rejetee: $localize`:@@statut.rejetee:Rejetée`,
};

export const TYPES_PAIEMENT: Record<TypePaiement, string> = {
  acompte: $localize`:@@paiement.acompte:Acompte`,
  solde: $localize`:@@paiement.solde:Solde`,
};
