import { Equipement, LogementResume, Piece, TypeLogement } from '../api/logement';

export const EQUIPEMENTS: Record<Equipement, string> = {
  wifi: $localize`:@@equipement.wifi:Wifi`,
  'groupe-electrogene': $localize`:@@equipement.groupe:Groupe électrogène`,
  climatisation: $localize`:@@equipement.climatisation:Climatisation`,
  parking: $localize`:@@equipement.parking:Parking`,
  gardien: $localize`:@@equipement.gardien:Gardien`,
  'eau-chaude': $localize`:@@equipement.eau-chaude:Eau chaude`,
  'cuisine-equipee': $localize`:@@equipement.cuisine:Cuisine équipée`,
  television: $localize`:@@equipement.television:Télévision`,
};

export const TYPES: Record<TypeLogement, string> = {
  appartement: $localize`:@@type.appartement:Appartement`,
  maison: $localize`:@@type.maison:Maison`,
};

const PIECES: Record<Piece, string> = {
  salon: $localize`:@@piece.salon:Salon`,
  chambre: $localize`:@@piece.chambre:Chambre`,
  cuisine: $localize`:@@piece.cuisine:Cuisine`,
  'salle-de-bain': $localize`:@@piece.salle-de-bain:Salle de bain`,
  exterieur: $localize`:@@piece.exterieur:Extérieur`,
};

export function chambres(nombre: number): string {
  if (nombre === 0) {
    return $localize`:@@chambres.studio:Studio`;
  }
  return nombre === 1
    ? $localize`:@@chambres.une:1 chambre`
    : $localize`:@@chambres.plusieurs:${nombre}:nombre: chambres`;
}

export function personnes(nombre: number): string {
  return nombre === 1
    ? $localize`:@@personnes.une:1 personne`
    : $localize`:@@personnes.plusieurs:${nombre}:nombre: personnes`;
}

/** « Salon, Appartement 2 chambres, Mutoshi » */
export function descriptionPhoto(logement: LogementResume, piece: Piece | null): string {
  const lieu = `${logement.nom}, ${logement.quartier.nom}`;
  return piece ? `${PIECES[piece]}, ${lieu}` : lieu;
}
