import { Component, effect, inject, input } from '@angular/core';
import { ListeLogements } from '../../core/api/logement';
import { Resultat } from '../../core/api/resultat';
import { ARIANE_ACCUEIL, ARIANE_LOGEMENTS } from '../../core/seo/ariane';
import { schemaAriane } from '../../core/seo/schemas';
import { Seo } from '../../core/seo/seo';
import { BasculeMonnaie } from '../../ui/bascule-monnaie/bascule-monnaie';
import { FilAriane } from '../../ui/fil-ariane/fil-ariane';
import { FiltrePrix } from '../../ui/filtre-prix/filtre-prix';
import { GrilleLogements } from '../../ui/grille-logements/grille-logements';
import { Pagination } from '../../ui/pagination/pagination';
import { EtatPage } from '../etat-page/etat-page';

@Component({
  selector: 'app-logements',
  imports: [BasculeMonnaie, FilAriane, FiltrePrix, GrilleLogements, Pagination, EtatPage],
  templateUrl: './logements.html',
  styleUrl: './logements.scss',
})
export class Logements {
  readonly resultat = input.required<Resultat<ListeLogements>>();
  /** Paramètre ?prix= de l'adresse. */
  readonly prix = input<string>();
  protected readonly ariane = [ARIANE_ACCUEIL, ARIANE_LOGEMENTS];

  constructor() {
    const seo = inject(Seo);
    effect(() => {
      const resultat = this.resultat();
      if (resultat.etat !== 'ok') {
        return;
      }
      const { page } = resultat.valeur;
      // Une liste filtrée renvoie à la liste complète : une seule adresse pour Google.
      const chemin = page > 1 && !this.prix() ? `logements?page=${page}` : 'logements';
      const titre = $localize`:@@logements.seo.titre:Logements meublés à louer à Kolwezi`;
      seo.appliquer({
        titre: page > 1 ? `${titre} (${page}) | KolHome` : `${titre} | KolHome`,
        description: $localize`:@@logements.seo.description:Appartements et maisons meublés à la nuitée à Golf, Mutoshi, Joli Site et au Centre-ville de Kolwezi. Prix en dollars, photos et équipements.`,
        chemin,
        donnees: [schemaAriane(seo.racine, this.ariane)],
      });
    });
  }
}
