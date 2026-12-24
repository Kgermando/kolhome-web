import { Component, computed, inject, input, signal } from '@angular/core';
import { FormField, FormRoot, form, minLength, pattern, required } from '@angular/forms/signals';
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
  selector: 'app-inscription',
  imports: [FormField, FormRoot, RouterLink, Bouton, Champ, BoutonGoogle],
  templateUrl: './inscription.html',
  styleUrl: './inscription.scss',
})
export class Inscription {
  /** Paramètre ?retour= : la page à ouvrir une fois le compte créé. */
  readonly retour = input<string>();

  private readonly compte = inject(Compte);
  private readonly router = inject(Router);
  protected readonly erreur = signal('');
  protected readonly premiereErreur = premiereErreur;
  protected readonly parametres = computed(() => ({ retour: this.retour() }));

  protected readonly f = form(
    signal({ nom: '', telephone: '', motDePasse: '' }),
    (p) => {
      required(p.nom, { message: $localize`:@@erreur.nom:Indiquez votre nom complet.` });
      required(p.telephone, {
        message: $localize`:@@champ.telephone.requis:Indiquez votre numéro.`,
      });
      pattern(p.telephone, FORMAT_TELEPHONE, {
        message: $localize`:@@erreur.telephone:Ce numéro de téléphone est incorrect.`,
      });
      required(p.motDePasse, {
        message: $localize`:@@champ.mot-de-passe.requis:Indiquez votre mot de passe.`,
      });
      minLength(p.motDePasse, 8, {
        message: $localize`:@@erreur.mot-de-passe:Le mot de passe doit avoir au moins 8 caractères.`,
      });
    },
    { submission: { action: () => this.inscrire() } },
  );

  constructor() {
    inject(Seo).prive($localize`:@@inscription.titre:Créer un compte`);
  }

  private async inscrire(): Promise<void> {
    const { nom, telephone, motDePasse } = this.f().value();
    this.erreur.set('');
    try {
      const u = await firstValueFrom(this.compte.inscrire(nom, telephone, motDePasse));
      await this.router.navigateByUrl(adresseRetour(this.retour(), u?.role));
    } catch (e) {
      this.erreur.set(messageErreur(e));
    }
  }
}
