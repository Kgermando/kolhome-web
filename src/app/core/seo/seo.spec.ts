import { LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ORIGINE_SITE } from './origine-site';
import { Seo } from './seo';

function appliquer(locale: string, indexable = true) {
  TestBed.configureTestingModule({
    providers: [
      { provide: LOCALE_ID, useValue: locale },
      { provide: ORIGINE_SITE, useValue: 'https://kolhome.test' },
    ],
  });
  TestBed.inject(Seo).appliquer({ titre: 'T', description: 'D', chemin: 'logements', indexable });
  return {
    robots: document.querySelector('meta[name=robots]')?.getAttribute('content'),
    canonical: document.querySelector('link[rel=canonical]')?.getAttribute('href'),
    langues: [...document.querySelectorAll('link[hreflang]')].map((l) =>
      l.getAttribute('hreflang'),
    ),
  };
}

describe('Seo', () => {
  it('indexe le français avec canonical, sans annoncer les langues non relues', () => {
    expect(appliquer('fr-CD')).toEqual({
      robots: 'index, follow',
      canonical: 'https://kolhome.test/fr/logements',
      langues: ['fr', 'x-default'],
    });
  });

  it('garde une langue en brouillon hors des moteurs de recherche', () => {
    expect(appliquer('sw-CD')).toEqual({ robots: 'noindex', canonical: undefined, langues: [] });
  });

  it("n'indexe pas une page d'erreur", () => {
    expect(appliquer('fr-CD', false).robots).toBe('noindex');
  });
});
