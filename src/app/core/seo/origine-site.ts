import { DOCUMENT, InjectionToken, inject } from '@angular/core';

/** Origine publique du site. Le serveur la remplace par SITE_URL. */
export const ORIGINE_SITE = new InjectionToken<string>('ORIGINE_SITE', {
  providedIn: 'root',
  factory: () => inject(DOCUMENT).location.origin,
});
