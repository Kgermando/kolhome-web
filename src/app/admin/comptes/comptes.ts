import { HttpClient, httpResource } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormField, FormRoot, form, required } from '@angular/forms/signals';
import { premiereErreur } from '../../client/formulaires';
import { Action, messageApi } from '../../core/gestion/action';
import { Compte } from '../../core/gestion/gestion';
import { ROLES } from '../../core/gestion/libelles';
import { Seo } from '../../core/seo/seo';
import { Bouton } from '../../ui/bouton/bouton';
import { Champ } from '../../ui/champ/champ';
import { Confirmer } from '../../espace/confirmer/confirmer';

/** Comptes : ajout des propriétaires et de l'équipe, aide aux mots de passe oubliés. */
@Component({
  selector: 'app-comptes',
  imports: [FormField, FormRoot, Bouton, Champ, Confirmer],
  templateUrl: './comptes.html',
  styleUrl: './comptes.scss',
})
export class Comptes {
  private readonly http = inject(HttpClient);
  protected readonly roles = ROLES;
  protected readonly messageApi = messageApi;
  protected readonly premiereErreur = premiereErreur;
  protected readonly action = new Action();
  protected readonly recherche = signal('');
  protected readonly liste = httpResource<Compte[]>(() => ({
    url: '/api/v1/admin/utilisateurs',
    params: { recherche: this.recherche() },
  }));
  /** Mot de passe provisoire, montré une seule fois. */
  protected readonly provisoire = signal<{
    nom: string;
    telephone: string;
    motDePasse: string;
  } | null>(null);
  private readonly modele = signal({ nom: '', telephone: '', role: 'proprietaire' });

  protected readonly f = form(
    this.modele,
    (p) => {
      required(p.nom, {
        message: $localize`:@@admin.comptes.ecrivez-nom-complet:Écrivez le nom complet.`,
      });
      required(p.telephone, {
        message: $localize`:@@admin.comptes.ecrivez-numero:Écrivez le numéro.`,
      });
    },
    {
      submission: {
        action: async () => {
          const r = await this.action.lancer(() =>
            this.http.post<{ utilisateur: Compte; motDePasse: string }>(
              '/api/v1/admin/utilisateurs',
              this.modele(),
            ),
          );
          if (r) {
            this.provisoire.set({
              nom: r.utilisateur.nom,
              telephone: r.utilisateur.telephone,
              motDePasse: r.motDePasse,
            });
            this.modele.set({ nom: '', telephone: '', role: 'proprietaire' });
            this.f().reset();
            this.liste.reload();
          }
        },
      },
    },
  );

  constructor() {
    inject(Seo).prive($localize`:@@admin.comptes.comptes:Comptes`);
  }

  protected questionMotDePasse(c: Compte): string {
    return $localize`:@@admin.comptes.question-mot-de-passe:Avez-vous vérifié que c’est bien ${c.nom}:nom: ? Ses appareils seront déconnectés.`;
  }

  protected questionProprietaire(c: Compte): string {
    return $localize`:@@admin.comptes.question-proprietaire:${c.nom}:nom: pourra ajouter ses logements.`;
  }

  protected chercher(evenement: Event): void {
    this.recherche.set((evenement.target as HTMLInputElement).value.trim());
  }

  protected async reinitialiser(c: Compte): Promise<void> {
    const r = await this.action.lancer(() =>
      this.http.post<{ motDePasse: string }>(
        `/api/v1/admin/utilisateurs/${c.id}/mot-de-passe`,
        null,
      ),
    );
    if (r) {
      this.provisoire.set({ nom: c.nom, telephone: c.telephone, motDePasse: r.motDePasse });
    }
  }

  protected async rendreProprietaire(c: Compte): Promise<void> {
    await this.action.lancer(
      () => this.http.post(`/api/v1/admin/utilisateurs/${c.id}/proprietaire`, null),
      $localize`:@@admin.comptes.devenu-proprietaire:${c.nom}:nom: est maintenant propriétaire.`,
    );
    this.liste.reload();
  }
}
