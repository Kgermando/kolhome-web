import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LogementResume } from '../../core/api/logement';
import { Quartier } from '../../core/api/quartier';
import { schemaOrganisation } from '../../core/seo/schemas';
import { Seo } from '../../core/seo/seo';
import { Badge } from '../../ui/badge/badge';
import { GrilleLogements } from '../../ui/grille-logements/grille-logements';
import { Icone } from '../../ui/icone/icone';
import { RechercheLogement } from '../../ui/recherche-logement/recherche-logement';

@Component({
  selector: 'app-accueil',
  imports: [RouterLink, Badge, GrilleLogements, Icone, RechercheLogement],
  templateUrl: './accueil.html',
  styleUrl: './accueil.scss',
})
export class Accueil {
  readonly quartiers = input.required<Quartier[]>();
  readonly vedettes = input.required<LogementResume[]>();

  constructor() {
    const seo = inject(Seo);
    seo.appliquer({
      titre: $localize`:@@accueil.seo.titre:Appartements et maisons meublés à Kolwezi | KolHome`,
      description: $localize`:@@accueil.seo.description:Louez à la nuitée un appartement ou une maison meublée à Kolwezi. Logements contrôlés, photographiés et filmés par l'équipe KolHome.`,
      chemin: '',
      donnees: [schemaOrganisation(seo.origine, seo.racine)],
    });
  }
}
