import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Action } from '../../core/gestion/action';
import { AnnoncesApi } from '../../core/gestion/annonces-api';
import { SaisieAnnonce } from '../../core/gestion/gestion';
import { Seo } from '../../core/seo/seo';
import { FormulaireAnnonce } from '../../espace/formulaire-annonce/formulaire-annonce';

@Component({
  selector: 'app-nouveau-logement',
  imports: [RouterLink, FormulaireAnnonce],
  templateUrl: './nouveau.html',
  styleUrl: './nouveau.scss',
})
export class NouveauLogement {
  private readonly api = inject(AnnoncesApi);
  private readonly router = inject(Router);
  protected readonly action = new Action();

  constructor() {
    inject(Seo).prive($localize`:@@proprietaire.nouveau.ajouter-logement:Ajouter un logement`);
  }

  protected async creer(saisie: SaisieAnnonce): Promise<void> {
    const a = await this.action.lancer(() => this.api.creer(saisie));
    if (a) {
      await this.router.navigate(['/proprietaire/logements', a.id]);
    }
  }
}
