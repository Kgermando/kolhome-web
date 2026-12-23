import { Component, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EtatErreur } from '../../core/api/resultat';
import { Seo } from '../../core/seo/seo';
import { Bouton } from '../../ui/bouton/bouton';
import { TEXTES_ETATS } from './textes';

/** Page d'erreur : adresse inconnue, logement retiré ou API injoignable. */
@Component({
  selector: 'app-etat-page',
  imports: [RouterLink, Bouton],
  templateUrl: './etat-page.html',
  styleUrl: './etat-page.scss',
})
export class EtatPage {
  /** Le routeur passe « undefined » quand la route ne fournit pas l'état : on retombe sur « introuvable ». */
  readonly etat = input<EtatErreur, EtatErreur | undefined>('introuvable', {
    transform: (e) => e ?? 'introuvable',
  });
  protected readonly textes = TEXTES_ETATS;

  constructor() {
    const seo = inject(Seo);
    effect(() => {
      const { titre, texte } = TEXTES_ETATS[this.etat()];
      seo.appliquer({
        titre: `${titre} | KolHome`,
        description: texte,
        chemin: '',
        indexable: false,
      });
    });
  }
}
