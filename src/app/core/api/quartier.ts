import { CodeLangue } from '../langue/langues';

export interface Quartier {
  id: string;
  slug: string;
  nom: string;
  texte: string;
  langueTexte: CodeLangue;
  /** Langues dont le texte est traduit et relu. */
  langues: CodeLangue[];
}
