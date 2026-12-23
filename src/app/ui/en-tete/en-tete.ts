import { NgOptimizedImage } from '@angular/common';
import { Component, afterNextRender, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Compte } from '../../core/compte/compte';
import { MenuCompte } from '../menu-compte/menu-compte';

@Component({
  selector: 'app-en-tete',
  imports: [NgOptimizedImage, RouterLink, RouterLinkActive, MenuCompte],
  templateUrl: './en-tete.html',
  styleUrl: './en-tete.scss',
})
export class EnTete {
  private readonly compte = inject(Compte);

  constructor() {
    afterNextRender(() => this.compte.charger().subscribe({ error: () => undefined }));
  }

  // Un simple href="#contenu" partirait de la balise <base> et quitterait la page courante.
  protected allerAuContenu(evenement: Event): void {
    evenement.preventDefault();
    const contenu = (evenement.target as HTMLElement).ownerDocument.getElementById('contenu');
    contenu?.setAttribute('tabindex', '-1');
    contenu?.focus();
  }
}
