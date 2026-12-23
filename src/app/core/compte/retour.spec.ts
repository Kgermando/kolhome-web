import { PAGE_COMPTE, adresseRetour } from './retour';

describe('adresseRetour', () => {
  it('garde une page du site', () => {
    expect(adresseRetour('/reserver/test?arrivee=2026-12-24')).toBe(
      '/reserver/test?arrivee=2026-12-24',
    );
  });
  it('refuse un autre site', () => {
    for (const r of ['//mal.test', '/\\mal.test', 'https://mal.test', undefined]) {
      expect(adresseRetour(r)).toBe(PAGE_COMPTE);
    }
  });
});
