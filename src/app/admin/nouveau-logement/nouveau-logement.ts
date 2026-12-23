import { httpResource } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Action } from '../../core/gestion/action';
import { AnnoncesApi } from '../../core/gestion/annonces-api';
import { Compte, SaisieAnnonce } from '../../core/gestion/gestion';
import { Seo } from '../../core/seo/seo';
import { FormulaireAnnonce } from '../../espace/formulaire-annonce/formulaire-annonce';

/** L'équipe saisit un logement pour un propriétaire, par exemple pendant la visite. */
@Component({
  selector: 'app-nouveau-logement-admin',
  imports: [RouterLink, FormulaireAnnonce],
  templateUrl: './nouveau-logement.html',
  styleUrl: './nouveau-logement.scss',
})
export class NouveauLogementAdmin {
  private readonly api = inject(AnnoncesApi);
  private readonly router = inject(Router);
  protected readonly proprietaires = httpResource<Compte[]>(() => ({
    url: '/api/v1/admin/utilisateurs',
    params: { role: 'proprietaire' },
  }));
  protected readonly proprietaire = signal('');
  protected readonly action = new Action();

  constructor() {
    inject(Seo).prive($localize`:@@admin.nouveau-logement.nouveau-logement:Nouveau logement`);
  }

  protected choisir(evenement: Event): void {
    this.proprietaire.set((evenement.target as HTMLSelectElement).value);
  }

  protected async creer(saisie: SaisieAnnonce): Promise<void> {
    if (!this.proprietaire()) {
      this.action.erreur.set(
        $localize`:@@admin.nouveau-logement.choisissez-proprietaire:Choisissez le propriétaire.`,
      );
      return;
    }
    const a = await this.action.lancer(() =>
      this.api.creer({ ...saisie, proprietaire: this.proprietaire() }),
    );
    if (a) {
      await this.router.navigate(['/admin/logements', a.id]);
    }
  }
}
