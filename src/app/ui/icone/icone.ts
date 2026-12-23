import { Component, computed, input } from '@angular/core';
import { ICONES, NomIcone } from './icones';

/** Icône décorative au trait de 2 px, toujours accompagnée d'un texte. */
@Component({
  selector: 'app-icone',
  templateUrl: './icone.html',
  styleUrl: './icone.scss',
})
export class Icone {
  readonly nom = input.required<NomIcone>();
  protected readonly trace = computed(() => ICONES[this.nom()]);
}
