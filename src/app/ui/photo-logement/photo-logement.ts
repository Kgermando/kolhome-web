import { NgOptimizedImage } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { LogementResume, Media } from '../../core/api/logement';
import { SRCSET_PHOTOS } from '../../core/api/photos';
import { descriptionPhoto } from '../../core/logements/libelles';

/** Photo 4:3 en plusieurs tailles, ou la vignette d'attente si elle manque. */
@Component({
  selector: 'app-photo-logement',
  imports: [NgOptimizedImage],
  templateUrl: './photo-logement.html',
  styleUrl: './photo-logement.scss',
})
export class PhotoLogement {
  readonly logement = input.required<LogementResume>();
  readonly photo = input.required<Media | null>();
  readonly sizes = input.required<string>();
  /** Vrai pour la première photo visible de la page seulement. */
  readonly prioritaire = input(false);

  protected readonly srcset = SRCSET_PHOTOS;
  protected readonly alt = computed(() =>
    descriptionPhoto(this.logement(), this.photo()?.piece ?? null),
  );
}
