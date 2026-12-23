import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LogementResume } from '../../core/api/logement';
import { EQUIPEMENTS, chambres, personnes } from '../../core/logements/libelles';
import { Badge } from '../badge/badge';
import { Prix } from '../prix/prix';
import { PhotoLogement } from '../photo-logement/photo-logement';

const EQUIPEMENTS_MAX = 3;

/** « 3-bedroom » et « 3 bedrooms » deviennent tous deux « 3 bedroom » pour la comparaison. */
function normaliser(texte: string): string {
  return texte
    .toLocaleLowerCase()
    .replaceAll('-', ' ')
    .replace(/(\p{L})s\b/gu, '$1');
}

@Component({
  selector: 'app-carte-logement',
  imports: [RouterLink, Badge, PhotoLogement, Prix],
  templateUrl: './carte-logement.html',
  styleUrl: './carte-logement.scss',
})
export class CarteLogement {
  readonly logement = input.required<LogementResume>();
  readonly prioritaire = input(false);

  protected readonly infos = computed(() => {
    const l = this.logement();
    const nom = normaliser(l.nom);
    // Pas de doublon : ce que le nom dit déjà (« Appartement 3 chambres », « 3-bedroom apartment ») n'est pas répété.
    return [
      l.quartier.nom,
      chambres(l.chambres),
      personnes(l.capacite),
      ...l.equipements.slice(0, EQUIPEMENTS_MAX).map((e) => EQUIPEMENTS[e]),
    ]
      .filter((info) => !nom.includes(normaliser(info)))
      .join(' · ');
  });
}
