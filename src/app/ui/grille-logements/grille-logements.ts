import { Component, input } from '@angular/core';
import { LogementResume } from '../../core/api/logement';
import { CarteLogement } from '../carte-logement/carte-logement';

@Component({
  selector: 'app-grille-logements',
  imports: [CarteLogement],
  templateUrl: './grille-logements.html',
  styleUrl: './grille-logements.scss',
})
export class GrilleLogements {
  readonly logements = input.required<LogementResume[]>();
}
