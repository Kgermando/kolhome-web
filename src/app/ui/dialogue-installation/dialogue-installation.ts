import { Component, ElementRef, effect, inject, viewChild } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { Connexion } from '../../core/pwa/connexion';
import { Installation } from '../../core/pwa/installation';
import { MiseAJour } from '../../core/pwa/mise-a-jour';
import { Bouton } from '../bouton/bouton';

/** Fenêtre au centre de l'écran, à l'ouverture : propose d'installer KolHome sur l'écran d'accueil. */
@Component({
  selector: 'app-dialogue-installation',
  imports: [Bouton, NgOptimizedImage],
  templateUrl: './dialogue-installation.html',
  styleUrl: './dialogue-installation.scss',
})
export class DialogueInstallation {
  protected readonly installation = inject(Installation);
  private readonly connexion = inject(Connexion);
  private readonly miseAJour = inject(MiseAJour);
  private readonly dialogue = viewChild.required<ElementRef<HTMLDialogElement>>('dialogue');

  constructor() {
    effect(() => {
      const d = this.dialogue().nativeElement;
      const montrer =
        this.connexion.enLigne() && !this.miseAJour.prete() && !!this.installation.proposition();
      if (montrer && !d.open) {
        d.showModal();
      } else if (!montrer && d.open) {
        d.close();
      }
    });
  }

  protected async installer(): Promise<void> {
    this.dialogue().nativeElement.close();
    await this.installation.installer();
  }

  /** « Plus tard », « Compris » ou touche Échap. */
  protected fermer(): void {
    this.installation.plusTard();
  }
}
