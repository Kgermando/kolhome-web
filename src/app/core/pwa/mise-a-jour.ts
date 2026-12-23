import { DOCUMENT } from '@angular/common';
import { Service, inject, signal } from '@angular/core';
import { SwUpdate } from '@angular/service-worker';
import { filter } from 'rxjs';

/** Prévient quand une nouvelle version du site est téléchargée : elle s'applique au rechargement. */
@Service()
export class MiseAJour {
  private readonly document = inject(DOCUMENT);
  private readonly sw = inject(SwUpdate);
  private readonly etat = signal(false);
  readonly prete = this.etat.asReadonly();

  constructor() {
    if (!this.sw.isEnabled) {
      return;
    }
    this.sw.versionUpdates
      .pipe(filter((e) => e.type === 'VERSION_READY'))
      .subscribe(() => this.etat.set(true));
    // Version abîmée dans le cache : on recharge pour repartir d'une version saine.
    this.sw.unrecoverable.subscribe(() => this.recharger());
  }

  recharger(): void {
    this.document.location.reload();
  }
}
