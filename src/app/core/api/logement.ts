import { CodeLangue } from '../langue/langues';

export type TypeLogement = 'appartement' | 'maison';
export type Piece = 'salon' | 'chambre' | 'cuisine' | 'salle-de-bain' | 'exterieur';
export type Equipement =
  | 'wifi'
  | 'groupe-electrogene'
  | 'climatisation'
  | 'parking'
  | 'gardien'
  | 'eau-chaude'
  | 'cuisine-equipee'
  | 'television';

export interface Media {
  id: string;
  piece: Piece | null;
  chemin: string;
  largeur: number | null;
  hauteur: number | null;
}

export interface LogementResume {
  id: string;
  slug: string;
  type: TypeLogement;
  nom: string;
  langueTexte: CodeLangue;
  quartier: { slug: string; nom: string };
  chambres: number;
  capacite: number;
  prixNuitCents: number;
  verifie: boolean;
  exemple: boolean;
  nouveau: boolean;
  /** Aucune nuit libre dans les 30 prochains jours. */
  complet: boolean;
  equipements: Equipement[];
  photo: Media | null;
}

export interface LogementDetail extends LogementResume {
  description: string;
  photos: Media[];
  video: Media | null;
  /** Langues traduites et relues. */
  langues: CodeLangue[];
}

export interface ListeLogements {
  logements: LogementResume[];
  total: number;
  page: number;
  pages: number;
}
