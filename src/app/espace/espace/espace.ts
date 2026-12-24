import { Component, computed, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Compte, Utilisateur } from '../../core/compte/compte';
import { NomIcone } from '../../ui/icone/icones';
import { Icone } from '../../ui/icone/icone';

export interface LienEspace {
  chemin: string;
  libelle: string;
  icone: NomIcone;
  /** Actif seulement sur cette adresse exacte (l'accueil de l'espace). */
  exact?: boolean;
  /** Montré seulement à ces rôles (par défaut : à tous ceux de l'espace). */
  roles?: Utilisateur['role'][];
  /** Seulement sur grand écran : sur téléphone, la barre du bas reste courte (le lien est dans « Plus »). */
  large?: boolean;
}

/** Cadre d'un espace : barre en bas sur téléphone, colonne à gauche sur grand écran. */
@Component({
  selector: 'app-espace',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, Icone],
  templateUrl: './espace.html',
  styleUrl: './espace.scss',
})
export class Espace {
  /** Données de la route. */
  readonly titre = input.required<string>();
  readonly liens = input.required<LienEspace[]>();

  private readonly compte = inject(Compte);
  protected readonly visibles = computed(() => {
    const role = this.compte.utilisateur()?.role;
    return this.liens().filter((l) => !l.roles || (role !== undefined && l.roles.includes(role)));
  });
}
