import { Component, inject, signal } from '@angular/core';
import { FormField, FormRoot, form, minLength, required } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { premiereErreur } from '../../client/formulaires';
import { Compte } from '../../core/compte/compte';
import { messageApi } from '../../core/gestion/action';
import { Seo } from '../../core/seo/seo';
import { Bouton } from '../../ui/bouton/bouton';
import { Champ } from '../../ui/champ/champ';

/** Compte de la personne connectée : mot de passe et déconnexion. */
@Component({
  selector: 'app-mot-de-passe',
  imports: [FormField, FormRoot, RouterLink, Bouton, Champ],
  templateUrl: './mot-de-passe.html',
  styleUrl: './mot-de-passe.scss',
})
export class MotDePasse {
  protected readonly compte = inject(Compte);
  private readonly router = inject(Router);
  protected readonly premiereErreur = premiereErreur;
  protected readonly erreur = signal('');
  protected readonly reussite = signal('');
  private readonly modele = signal({ ancien: '', nouveau: '' });

  protected readonly f = form(
    this.modele,
    (p) => {
      required(p.ancien, {
        message: $localize`:@@espace.mot-de-passe.ecrivez-mot-passe-actuel:Écrivez votre mot de passe actuel.`,
      });
      required(p.nouveau, {
        message: $localize`:@@espace.mot-de-passe.ecrivez-nouveau-mot-passe:Écrivez le nouveau mot de passe.`,
      });
      minLength(p.nouveau, 8, {
        message: $localize`:@@espace.mot-de-passe.8-caracteres-moins:8 caractères au moins.`,
      });
    },
    {
      submission: {
        action: async () => {
          this.erreur.set('');
          this.reussite.set('');
          try {
            const { ancien, nouveau } = this.modele();
            await firstValueFrom(this.compte.changerMotDePasse(ancien, nouveau), {
              defaultValue: undefined,
            });
            this.modele.set({ ancien: '', nouveau: '' });
            this.f().reset();
            this.reussite.set(
              $localize`:@@espace.mot-de-passe.mot-passe-change-vos:Mot de passe changé. Vos autres appareils sont déconnectés.`,
            );
          } catch (e) {
            this.erreur.set(messageApi(e));
          }
        },
      },
    },
  );

  constructor() {
    inject(Seo).prive($localize`:@@espace.mot-de-passe.mon-compte:Mon compte`);
  }

  protected async deconnecter(): Promise<void> {
    await firstValueFrom(this.compte.deconnecter(), { defaultValue: undefined });
    await this.router.navigateByUrl('/');
  }
}
