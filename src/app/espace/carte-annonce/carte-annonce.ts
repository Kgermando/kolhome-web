import { NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SRCSET_PHOTOS } from '../../core/api/photos';
import { DollarsPipe } from '../../core/gestion/dollars';
import { Annonce } from '../../core/gestion/gestion';
import { StatutAnnonceEtiquette } from '../statut-annonce/statut-annonce';

@Component({
  selector: 'app-carte-annonce',
  imports: [NgOptimizedImage, RouterLink, DollarsPipe, StatutAnnonceEtiquette],
  templateUrl: './carte-annonce.html',
  styleUrl: './carte-annonce.scss',
})
export class CarteAnnonce {
  readonly annonce = input.required<Annonce>();
  readonly lien = input.required<string>();
  readonly pourProprietaire = input(false);
  protected readonly srcset = SRCSET_PHOTOS;
}
