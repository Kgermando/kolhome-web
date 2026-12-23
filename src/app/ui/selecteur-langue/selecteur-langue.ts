import { Component, DOCUMENT, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LANGUE } from '../../core/langue/langue';
import { Icone } from '../icone/icone';
import { COOKIE_LANGUE, CodeLangue, LANGUES } from '../../core/langue/langues';

const UN_AN = 60 * 60 * 24 * 365;

@Component({
  selector: 'app-selecteur-langue',
  imports: [Icone],
  templateUrl: './selecteur-langue.html',
  styleUrl: './selecteur-langue.scss',
})
export class SelecteurLangue {
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  protected readonly langue = inject(LANGUE);

  /** La même page dans chaque langue. Chaque langue est un site à part : le lien recharge la page. */
  private readonly chemin = computed(
    () => this.router.lastSuccessfulNavigation()?.finalUrl?.toString() ?? '/',
  );
  protected readonly liens = computed(() =>
    LANGUES.map((l) => ({ ...l, href: `/${l.code}${this.chemin()}` })),
  );

  protected retenir(code: CodeLangue): void {
    this.document.cookie = `${COOKIE_LANGUE}=${code}; path=/; max-age=${UN_AN}; samesite=lax`;
  }
}
