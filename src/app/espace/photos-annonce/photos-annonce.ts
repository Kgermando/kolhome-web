import { NgOptimizedImage } from '@angular/common';
import { Component, inject, input, output, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Piece } from '../../core/api/logement';
import { SRCSET_PHOTOS } from '../../core/api/photos';
import { Action, messageApi } from '../../core/gestion/action';
import { AnnoncesApi } from '../../core/gestion/annonces-api';
import { Annonce } from '../../core/gestion/gestion';
import { reduirePhoto } from '../../core/gestion/reduire-photo';
import { Bouton } from '../../ui/bouton/bouton';
import { Confirmer } from '../confirmer/confirmer';

const PIECES: [Piece, string][] = [
  ['salon', $localize`:@@espace.photos-annonce.salon:Salon`],
  ['chambre', $localize`:@@espace.photos-annonce.chambre:Chambre`],
  ['cuisine', $localize`:@@espace.photos-annonce.cuisine:Cuisine`],
  ['salle-de-bain', $localize`:@@espace.photos-annonce.salle-bain:Salle de bain`],
  ['exterieur', $localize`:@@espace.photos-annonce.exterieur:Extérieur`],
];

/** Photos d'une annonce : envoi depuis le téléphone, choix de la première, retrait. */
@Component({
  selector: 'app-photos-annonce',
  imports: [NgOptimizedImage, Bouton, Confirmer],
  templateUrl: './photos-annonce.html',
  styleUrl: './photos-annonce.scss',
})
export class PhotosAnnonce {
  readonly annonce = input.required<Annonce>();
  readonly modifiable = input(true);
  /** Pas « change » : l'événement natif du champ de fichier remonterait sous ce nom. */
  readonly modifiee = output<Annonce>();

  private readonly api = inject(AnnoncesApi);
  protected readonly pieces = PIECES;
  protected readonly libelles = Object.fromEntries(PIECES) as Record<Piece, string>;
  protected readonly srcset = SRCSET_PHOTOS;
  protected readonly piece = signal<Piece>('salon');
  protected readonly progression = signal('');
  protected readonly action = new Action();

  protected texteAlt(p: { piece?: Piece | null }, premiere: boolean): string {
    const nom = p.piece ? this.libelles[p.piece] : $localize`:@@espace.photos-annonce.photo:Photo`;
    return premiere
      ? $localize`:@@espace.photos-annonce.alt-principale:${nom}:piece:, photo principale`
      : nom;
  }

  protected choisirPiece(evenement: Event): void {
    this.piece.set((evenement.target as HTMLSelectElement).value as Piece);
  }

  /** Les photos partent une par une : sur un réseau lent, chacune arrive entière. */
  protected async envoyer(evenement: Event): Promise<void> {
    const champ = evenement.target as HTMLInputElement;
    const fichiers = [...(champ.files ?? [])];
    champ.value = '';
    const erreurs: string[] = [];
    for (const [i, fichier] of fichiers.entries()) {
      this.progression.set(
        $localize`:@@espace.photos-annonce.envoi:Envoi de la photo ${i + 1}:numero: sur ${fichiers.length}:total:…`,
      );
      try {
        const photo = await reduirePhoto(fichier);
        this.modifiee.emit(
          await firstValueFrom(this.api.ajouterPhoto(this.annonce().id, photo, this.piece())),
        );
      } catch (e) {
        erreurs.push(
          `${fichier.name} : ${e instanceof Error && e.message === 'photo' ? $localize`:@@espace.photos-annonce.photo-illisible:photo illisible` : messageApi(e)}`,
        );
      }
    }
    this.progression.set(
      erreurs.length
        ? ''
        : $localize`:@@espace.photos-annonce.ajoutees:${fichiers.length}:nombre: photo(s) ajoutée(s).`,
    );
    this.action.erreur.set(erreurs.join(' '));
  }

  protected async mettreEnPremier(photo: string): Promise<void> {
    const a = await this.action.lancer(
      () => this.api.mettreEnPremier(this.annonce().id, photo),
      $localize`:@@espace.photos-annonce.photo-principale-changee:Photo principale changée.`,
    );
    if (a) {
      this.modifiee.emit(a);
    }
  }

  protected async retirer(photo: string): Promise<void> {
    const a = await this.action.lancer(
      () => this.api.retirerPhoto(this.annonce().id, photo),
      $localize`:@@espace.photos-annonce.photo-retiree:Photo retirée.`,
    );
    if (a) {
      this.modifiee.emit(a);
    }
  }
}
