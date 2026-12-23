import { Component, computed, effect, inject, input } from '@angular/core';
import { Resultat } from '../../core/api/resultat';
import { ARIANE_ACCUEIL, ARIANE_LOGEMENTS, arianeQuartier } from '../../core/seo/ariane';
import { schemaAriane } from '../../core/seo/schemas';
import { Seo } from '../../core/seo/seo';
import { BasculeMonnaie } from '../../ui/bascule-monnaie/bascule-monnaie';
import { FilAriane } from '../../ui/fil-ariane/fil-ariane';
import { FiltrePrix } from '../../ui/filtre-prix/filtre-prix';
import { GrilleLogements } from '../../ui/grille-logements/grille-logements';
import { Pagination } from '../../ui/pagination/pagination';
import { EtatPage } from '../etat-page/etat-page';
import { DonneesQuartier } from './quartier.resolver';

@Component({
  selector: 'app-quartier',
  imports: [BasculeMonnaie, FilAriane, FiltrePrix, GrilleLogements, Pagination, EtatPage],
  templateUrl: './quartier.html',
  styleUrl: './quartier.scss',
})
export class PageQuartier {
  readonly resultat = input.required<Resultat<DonneesQuartier>>();
  /** Paramètre ?prix= de l'adresse. */
  readonly prix = input<string>();

  protected readonly ariane = computed(() => {
    const r = this.resultat();
    return r.etat === 'ok'
      ? [ARIANE_ACCUEIL, ARIANE_LOGEMENTS, arianeQuartier(r.valeur.quartier)]
      : [];
  });

  constructor() {
    const seo = inject(Seo);
    effect(() => {
      const r = this.resultat();
      if (r.etat !== 'ok') {
        return;
      }
      const { quartier, liste } = r.valeur;
      const chemin = `kolwezi/${quartier.slug}`;
      seo.appliquer({
        titre: $localize`:@@quartier.seo.titre:Location meublée ${quartier.nom}:quartier:, Kolwezi | KolHome`,
        description: quartier.texte,
        chemin: liste.page > 1 && !this.prix() ? `${chemin}?page=${liste.page}` : chemin,
        langues: quartier.langues,
        // Un quartier sans vrai logement n'apporte rien à un visiteur venu de Google.
        indexable: liste.logements.some((l) => !l.exemple),
        donnees: [schemaAriane(seo.racine, this.ariane())],
      });
    });
  }
}
