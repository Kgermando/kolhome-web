import { EtapeAriane } from './schemas';

export const ARIANE_ACCUEIL: EtapeAriane = {
  libelle: $localize`:@@ariane.accueil:Accueil`,
  chemin: '',
};

export const ARIANE_LOGEMENTS: EtapeAriane = {
  libelle: $localize`:@@ariane.logements:Logements`,
  chemin: 'logements',
};

export function arianeQuartier(quartier: { slug: string; nom: string }): EtapeAriane {
  return { libelle: quartier.nom, chemin: `kolwezi/${quartier.slug}` };
}
