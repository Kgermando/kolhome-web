import { DOCUMENT, Service, inject } from '@angular/core';

export type JsonLd = Record<string, unknown>;

/** Écrit les données schema.org de la page dans une balise JSON-LD. */
@Service()
export class DonneesStructurees {
  private readonly document = inject(DOCUMENT);

  appliquer(elements: readonly JsonLd[]): void {
    this.document.head.querySelector('script[data-seo]')?.remove();
    if (!elements.length) {
      return;
    }
    const balise = this.document.createElement('script');
    balise.setAttribute('type', 'application/ld+json');
    balise.setAttribute('data-seo', '');
    // « < » est échappé : un nom de logement ne peut pas fermer la balise.
    balise.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': elements,
    }).replaceAll('<', '\\u003c');
    this.document.head.appendChild(balise);
  }
}
