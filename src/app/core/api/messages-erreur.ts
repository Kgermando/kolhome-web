import { HttpErrorResponse } from '@angular/common/http';

/** Messages par code renvoyé par l'API. Le code est stable, le texte est traduit ici. */
const MESSAGES: Record<string, string> = {
  nom_invalide: $localize`:@@erreur.nom:Indiquez votre nom complet.`,
  telephone_invalide: $localize`:@@erreur.telephone:Ce numéro de téléphone est incorrect.`,
  mot_de_passe_court: $localize`:@@erreur.mot-de-passe:Le mot de passe doit avoir au moins 8 caractères.`,
  telephone_pris: $localize`:@@erreur.telephone-pris:Un compte existe déjà avec ce numéro. Connectez-vous.`,
  identifiants_incorrects: $localize`:@@erreur.identifiants:Le numéro ou le mot de passe est incorrect.`,
  trop_d_essais: $localize`:@@erreur.essais:Trop d'essais. Réessayez dans 15 minutes.`,
  dates_prises: $localize`:@@erreur.dates-prises:Ces dates viennent d'être prises. Choisissez d'autres dates.`,
  date_passee: $localize`:@@erreur.date-passee:La date d'arrivée est déjà passée.`,
  sejour_trop_long: $localize`:@@erreur.sejour-long:Un séjour dure 90 nuits au maximum. Contactez-nous pour plus.`,
  trop_loin: $localize`:@@erreur.trop-loin:On peut réserver jusqu'à un an à l'avance.`,
  trop_en_attente: $localize`:@@erreur.en-attente:Vous avez déjà 2 réservations à payer. Payez-les ou annulez-les d'abord.`,
  trop_de_personnes: $localize`:@@erreur.personnes:Ce logement ne peut pas accueillir ce nombre de personnes.`,
  paiement_indisponible: $localize`:@@erreur.paiement-ferme:Le paiement n'est pas encore ouvert. Réessayez plus tard.`,
  logement_introuvable: $localize`:@@erreur.logement:Ce logement n'est pas disponible à la réservation.`,
  reference_invalide: $localize`:@@erreur.reference:Cette référence de transaction est incorrecte.`,
  reference_utilisee: $localize`:@@erreur.reference-prise:Cette référence a déjà été utilisée. Vérifiez votre SMS de confirmation.`,
  rien_a_payer: $localize`:@@erreur.rien-a-payer:Aucun paiement n'est attendu pour cette réservation.`,
  annulation_impossible: $localize`:@@erreur.annulation:Cette réservation ne peut plus être annulée ici. Contactez-nous.`,
};

const PANNE = $localize`:@@erreur.panne:Une erreur est survenue. Vérifiez votre connexion, puis réessayez.`;

export function codeErreur(erreur: unknown): string | undefined {
  return erreur instanceof HttpErrorResponse ? erreur.error?.erreur?.code : undefined;
}

export function messageErreur(erreur: unknown): string {
  return MESSAGES[codeErreur(erreur) ?? ''] ?? PANNE;
}
