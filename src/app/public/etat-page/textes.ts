import { EtatErreur } from '../../core/api/resultat';

export const TEXTES_ETATS: Record<EtatErreur, { titre: string; texte: string }> = {
  introuvable: {
    titre: $localize`:@@etat.introuvable.titre:Cette page n'existe pas`,
    texte: $localize`:@@etat.introuvable.texte:L'adresse est incorrecte ou la page a été retirée.`,
  },
  retire: {
    titre: $localize`:@@etat.retire.titre:Ce logement n'est plus proposé`,
    texte: $localize`:@@etat.retire.texte:Son annonce a été retirée. D'autres logements sont disponibles.`,
  },
  indisponible: {
    titre: $localize`:@@etat.indisponible.titre:La page ne peut pas s'afficher`,
    texte: $localize`:@@etat.indisponible.texte:Vérifiez votre connexion, puis réessayez dans un moment.`,
  },
};
