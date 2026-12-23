import { Component, computed, input } from '@angular/core';
import { StatutAnnonce } from '../../core/gestion/gestion';
import { STATUTS_ANNONCE } from '../../core/gestion/libelles';

@Component({
  selector: 'app-statut-annonce',
  templateUrl: './statut-annonce.html',
  styleUrl: './statut-annonce.scss',
  host: { '[class]': 'statut()' },
})
export class StatutAnnonceEtiquette {
  readonly statut = input.required<StatutAnnonce>();
  /** Le propriétaire lit « Envoyée à KolHome » au lieu de « À vérifier ». */
  readonly pourProprietaire = input(false);
  protected readonly texte = computed(() =>
    this.pourProprietaire() && this.statut() === 'soumis'
      ? $localize`:@@espace.statut-annonce.envoyee-kolhome:Envoyée à KolHome`
      : STATUTS_ANNONCE[this.statut()],
  );
}
