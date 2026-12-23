import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { Compte, Utilisateur } from '../../core/compte/compte';
import { PAGE_COMPTE } from '../../core/compte/retour';
import { LANGUE } from '../../core/langue/langue';
import { Icone } from '../icone/icone';
import { SelecteurLangue } from '../selecteur-langue/selecteur-langue';

interface LienMenu {
  chemin: string;
  libelle: string;
}

const ESPACE = $localize`:@@menu.espace-proprietaire:Espace propriétaire`;
const EQUIPE = $localize`:@@menu.espace-equipe:Espace équipe`;
const RESERVATIONS = $localize`:@@menu.reservations:Mes réservations`;
const MOT_DE_PASSE = $localize`:@@menu.mot-de-passe:Mot de passe`;

/** Liens du compte selon le rôle. */
function liensDe(role: Utilisateur['role']): LienMenu[] {
  switch (role) {
    case 'admin':
    case 'equipe':
      return [
        { chemin: '/admin', libelle: EQUIPE },
        { chemin: '/admin/compte', libelle: MOT_DE_PASSE },
      ];
    case 'proprietaire':
      return [
        { chemin: '/proprietaire', libelle: ESPACE },
        { chemin: PAGE_COMPTE, libelle: RESERVATIONS },
        { chemin: '/proprietaire/compte', libelle: MOT_DE_PASSE },
      ];
    default:
      return [{ chemin: PAGE_COMPTE, libelle: RESERVATIONS }];
  }
}

/** Menu déroulant de l'en-tête : langue, liens du compte, déconnexion. */
@Component({
  selector: 'app-menu-compte',
  imports: [RouterLink, Icone, SelecteurLangue],
  templateUrl: './menu-compte.html',
  styleUrl: './menu-compte.scss',
  host: {
    '(document:click)': 'cliquerAilleurs($event)',
    '(document:keydown.escape)': 'fermer(true)',
  },
})
export class MenuCompte {
  private readonly hote = inject(ElementRef<HTMLElement>);
  private readonly router = inject(Router);
  private readonly compte = inject(Compte);
  private readonly bouton = viewChild.required<ElementRef<HTMLButtonElement>>('bouton');

  protected readonly langue = inject(LANGUE);
  protected readonly utilisateur = this.compte.utilisateur;
  protected readonly ouvert = signal(false);
  protected readonly liens = computed(() => {
    const u = this.utilisateur();
    return u ? liensDe(u.role) : [];
  });

  protected basculer(): void {
    this.ouvert.update((o) => !o);
  }

  protected fermer(rendreFocus = false): void {
    if (!this.ouvert()) {
      return;
    }
    this.ouvert.set(false);
    if (rendreFocus) {
      this.bouton().nativeElement.focus();
    }
  }

  protected cliquerAilleurs(evenement: MouseEvent): void {
    if (!this.hote.nativeElement.contains(evenement.target as Node)) {
      this.fermer();
    }
  }

  protected async deconnecter(): Promise<void> {
    this.fermer();
    await firstValueFrom(this.compte.deconnecter(), { defaultValue: undefined });
    await this.router.navigateByUrl('/');
  }
}
