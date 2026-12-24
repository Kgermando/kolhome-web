/**
 * Libellés des actions du journal. La clé est la méthode et la route renvoyées par l'API,
 * sans /api/v1. Une action absente de la liste est montrée telle quelle.
 */
export const ACTIONS_JOURNAL: Record<string, string> = {
  'POST /auth/connexion': $localize`:@@journal.action.connexion:Connexion`,
  'POST /auth/google': $localize`:@@journal.action.google:Connexion avec Google`,
  'POST /auth/inscription': $localize`:@@journal.action.inscription:Création de son compte`,
  'POST /auth/deconnexion': $localize`:@@journal.action.deconnexion:Déconnexion`,
  'PUT /auth/mot-de-passe': $localize`:@@journal.action.mot-de-passe:Changement de son mot de passe`,
  'POST /admin/utilisateurs': $localize`:@@journal.action.compte-cree:Création d'un compte`,
  'PUT /admin/utilisateurs/:id/role': $localize`:@@journal.action.role:Changement de rôle`,
  'PUT /admin/utilisateurs/:id/actif': $localize`:@@journal.action.actif:Activation ou désactivation d'un compte`,
  'POST /admin/utilisateurs/:id/mot-de-passe': $localize`:@@journal.action.provisoire:Mot de passe provisoire créé`,
  'POST /admin/utilisateurs/:id/proprietaire': $localize`:@@journal.action.proprietaire:Client rendu propriétaire`,
  'POST /admin/paiements/:id/confirmation': $localize`:@@journal.action.paiement-confirme:Paiement confirmé`,
  'POST /admin/paiements/:id/rejet': $localize`:@@journal.action.paiement-rejete:Paiement rejeté`,
  'POST /admin/remboursements/:id/fait': $localize`:@@journal.action.rembourse:Remboursement fait`,
  'POST /admin/reservations/:id/annulation': $localize`:@@journal.action.annulation-equipe:Séjour annulé par l'équipe`,
  'POST /admin/logements': $localize`:@@journal.action.logement-cree:Logement ajouté`,
  'PUT /admin/logements/:id': $localize`:@@journal.action.logement-modifie:Logement modifié`,
  'PUT /admin/logements/:id/prix': $localize`:@@journal.action.prix:Prix changé`,
  'PUT /admin/logements/:id/statut': $localize`:@@journal.action.statut:Statut d'un logement changé`,
  'PUT /admin/logements/:id/commission': $localize`:@@journal.action.commission:Commission fixée`,
  'PUT /admin/logements/:id/verification': $localize`:@@journal.action.verification:Vérification d'un logement`,
  'PUT /admin/logements/:id/traductions/:langue': $localize`:@@journal.action.traduction:Traduction d'un logement`,
  'POST /admin/logements/:id/photos': $localize`:@@journal.action.photo-ajoutee:Photo ajoutée`,
  'DELETE /admin/logements/:id/photos/:photo': $localize`:@@journal.action.photo-retiree:Photo retirée`,
  'PUT /admin/logements/:id/photos/:photo/premiere': $localize`:@@journal.action.photo-premiere:Photo principale changée`,
  'POST /admin/reversements': $localize`:@@journal.action.versement:Versement enregistré`,
  'POST /admin/taux': $localize`:@@journal.action.taux-saisi:Taux saisi`,
  'PUT /admin/taux/:id': $localize`:@@journal.action.taux-decide:Taux confirmé ou refusé`,
  'PUT /admin/reglages/whatsapp': $localize`:@@journal.action.whatsapp:Numéro WhatsApp changé`,
  'PUT /admin/reglages/operateurs/:code': $localize`:@@journal.action.operateur:Numéro marchand changé`,
  'POST /reservations': $localize`:@@journal.action.reservation:Réservation faite`,
  'POST /reservations/:id/paiements': $localize`:@@journal.action.paiement-declare:Paiement déclaré`,
  'POST /reservations/:id/annulation': $localize`:@@journal.action.annulation-client:Séjour annulé par le client`,
  'POST /proprietaire/logements/:id/envoi': $localize`:@@journal.action.envoi:Logement envoyé pour vérification`,
  'POST /proprietaire/logements/:id/dates': $localize`:@@journal.action.dates-bloquees:Dates bloquées`,
  'DELETE /proprietaire/logements/:id/dates/:date': $localize`:@@journal.action.dates-debloquees:Dates débloquées`,
};

/** Libellé d'une action ; les routes de logement du propriétaire reprennent celles de l'équipe. */
export function libelleAction(action: string): string {
  return ACTIONS_JOURNAL[action] ?? ACTIONS_JOURNAL[action.replace(' /proprietaire/', ' /admin/')] ?? action;
}

/** Précisions enregistrées avec certaines actions. */
export const DETAILS_JOURNAL: Record<string, string> = {
  active: $localize`:@@journal.detail.active:compte réactivé`,
  desactive: $localize`:@@journal.detail.desactive:compte désactivé`,
};
