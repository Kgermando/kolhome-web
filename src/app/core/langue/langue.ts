import { InjectionToken, LOCALE_ID, inject } from '@angular/core';
import { CodeLangue, LANGUES, LANGUE_PAR_DEFAUT } from './langues';

/** Langue de la version affichée : « fr » pour la locale fr-CD, etc. */
export const LANGUE = new InjectionToken<CodeLangue>('LANGUE', {
  providedIn: 'root',
  factory: () => {
    const prefixe = inject(LOCALE_ID).split('-')[0];
    return LANGUES.find((l) => l.code === prefixe)?.code ?? LANGUE_PAR_DEFAUT;
  },
});
