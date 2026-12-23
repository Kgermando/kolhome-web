import { Component, ElementRef, effect, input, output, signal, viewChild } from '@angular/core';
import { Bouton } from '../../ui/bouton/bouton';

/** Bouton en deux temps pour une action qu'on ne peut pas défaire. */
@Component({
  selector: 'app-confirmer',
  imports: [Bouton],
  templateUrl: './confirmer.html',
  styleUrl: './confirmer.scss',
})
export class Confirmer {
  readonly libelle = input.required<string>();
  readonly question = input.required<string>();
  readonly oui = input($localize`:@@espace.confirmer.confirmer:Confirmer`);
  readonly variante = input<'secondaire' | 'contour'>('contour');
  readonly desactive = input(false);
  readonly valide = output<void>();

  protected readonly ouvert = signal(false);
  private readonly boutonOui = viewChild('boutonOui', { read: ElementRef<HTMLButtonElement> });
  private readonly boutonDepart = viewChild('boutonDepart', {
    read: ElementRef<HTMLButtonElement>,
  });
  private revenir = false;

  constructor() {
    // Le focus suit la question, puis revient au bouton de départ.
    effect(() => {
      const oui = this.boutonOui();
      const depart = this.boutonDepart();
      if (oui) {
        oui.nativeElement.focus();
      } else if (depart && this.revenir) {
        this.revenir = false;
        depart.nativeElement.focus();
      }
    });
  }

  protected fermer(): void {
    this.revenir = true;
    this.ouvert.set(false);
  }

  protected valider(): void {
    this.ouvert.set(false);
    this.valide.emit();
  }
}
