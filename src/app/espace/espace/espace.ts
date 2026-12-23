import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NomIcone } from '../../ui/icone/icones';
import { Icone } from '../../ui/icone/icone';

export interface LienEspace {
  chemin: string;
  libelle: string;
  icone: NomIcone;
  /** Actif seulement sur cette adresse exacte (l'accueil de l'espace). */
  exact?: boolean;
}

/** Cadre d'un espace : barre en bas sur téléphone, colonne à gauche sur grand écran. */
@Component({
  selector: 'app-espace',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, Icone],
  templateUrl: './espace.html',
  styleUrl: './espace.scss',
  host: { lang: 'fr' },
})
export class Espace {
  /** Données de la route. */
  readonly titre = input.required<string>();
  readonly liens = input.required<LienEspace[]>();
}
