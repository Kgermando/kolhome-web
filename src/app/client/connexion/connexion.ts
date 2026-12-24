import { Component, computed, inject, input, signal } from '@angular/core';
import { FormField, FormRoot, form, pattern, required } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { messageErreur } from '../../core/api/messages-erreur';
import { Compte } from '../../core/compte/compte';
import { adresseRetour } from '../../core/compte/retour';
import { Seo } from '../../core/seo/seo';
import { Bouton } from '../../ui/bouton/bouton';
import { Champ } from '../../ui/champ/champ';
import { BoutonGoogle } from '../bouton-google/bouton-google';
import { FORMAT_TELEPHONE, premiereErreur } from '../formulaires';

@Component({
  selector: 'app-connexion',
  imports: [FormField, FormRoot, RouterLink, Bouton, Champ, BoutonGoogle],
  templateUrl: './connexion.html',
  styleUrl: './connexion.scss',
})
export class Connexion {
  /** Paramètre ?retour= : la page à ouvrir une fois connecté. */
  readonly retour = input<string>();

  private readonly compte = inject(Compte);
  private readonly router = inject(Router);
  protected readonly erreur = signal('');
  protected readonly premiereErreur = premiereErreur;
  protected readonly parametres = computed(() => ({ retour: this.retour() }));

  protected readonly f = form(
    signal({ telephone: '', motDePasse: '' }),
    (p) => {
      required(p.telephone, {
        message: $localize`:@@champ.telephone.requis:Indiquez votre numéro.`,
      });
      pattern(p.telephone, FORMAT_TELEPHONE, {
        message: $localize`:@@erreur.telephone:Ce numéro de téléphone est incorrect.`,
      });
      required(p.motDePasse, {
        message: $localize`:@@champ.mot-de-passe.requis:Indiquez votre mot de passe.`,
      });
    },
    { submission: { action: () => this.connecter() } },
  );

  constructor() {
    inject(Seo).prive($localize`:@@connexion.titre:Se connecter`);
  }

  private async connecter(): Promise<void> {
    const { telephone, motDePasse } = this.f().value();
    this.erreur.set('');
    try {
      const u = await firstValueFrom(this.compte.connecter(telephone, motDePasse));
      await this.router.navigateByUrl(adresseRetour(this.retour(), u?.role));
    } catch (e) {
      this.erreur.set(messageErreur(e));
    }
  }
}
