export type CodeLangue = 'fr' | 'en' | 'sw';

export interface Langue {
  code: CodeLangue;
  nom: string;
  /** Faux tant que la traduction est un brouillon : les pages restent en noindex. */
  relue: boolean;
}

export const LANGUES: readonly Langue[] = [
  { code: 'fr', nom: 'Français', relue: true },
  { code: 'en', nom: 'English', relue: false },
  { code: 'sw', nom: 'Kiswahili', relue: false },
];

export const LANGUE_PAR_DEFAUT: CodeLangue = 'fr';
export const COOKIE_LANGUE = 'langue';
