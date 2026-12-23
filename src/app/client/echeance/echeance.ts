import { Component, DestroyRef, computed, inject, input, output, signal } from '@angular/core';

/** Temps restant pour payer. */
@Component({
  selector: 'app-echeance',
  templateUrl: './echeance.html',
  styleUrl: './echeance.scss',
})
export class Echeance {
  readonly fin = input.required<string>();
  readonly terminee = output<void>();

  private readonly maintenant = signal(Date.now());
  private signalee = false;
  private readonly secondes = computed(() =>
    Math.max(0, Math.ceil((Date.parse(this.fin()) - this.maintenant()) / 1000)),
  );
  protected readonly reste = computed(() => {
    const s = this.secondes();
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  });

  constructor() {
    const horloge = setInterval(() => {
      this.maintenant.set(Date.now());
      if (this.secondes() === 0 && !this.signalee) {
        this.signalee = true;
        this.terminee.emit();
      }
    }, 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(horloge));
  }
}
