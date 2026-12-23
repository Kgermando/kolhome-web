import { isPlatformBrowser } from '@angular/common';
import { ApplicationRef, PLATFORM_ID, Service, inject, isDevMode } from '@angular/core';

/**
 * La première page arrive déjà remplie par le serveur : ses appels à l'API ne passent pas par le
 * réseau, donc le service worker ne les garde pas. On les refait une fois la page prête, pour
 * qu'elle s'ouvre aussi hors connexion.
 */
@Service()
export class MemoireHorsConnexion {
  private readonly active =
    isPlatformBrowser(inject(PLATFORM_ID)) && !isDevMode() && 'serviceWorker' in navigator;
  private readonly adresses = new Set<string>();
  private pagePrete = false;

  constructor() {
    if (this.active) {
      void inject(ApplicationRef)
        .whenStable()
        .then(() => this.garder());
    }
  }

  noter(adresse: string): void {
    if (this.active && !this.pagePrete) {
      this.adresses.add(adresse);
    }
  }

  private async garder(): Promise<void> {
    this.pagePrete = true;
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) {
      await new Promise((ok) =>
        navigator.serviceWorker.addEventListener('controllerchange', ok, { once: true }),
      );
    }
    // Un échec est sans gravité : la page est déjà affichée.
    await Promise.allSettled([...this.adresses].map((adresse) => fetch(adresse)));
  }
}
