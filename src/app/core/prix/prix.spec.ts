import { convertir, formaterDollars, prixParNuit } from './prix';

describe('prix', () => {
  it('écrit le montant, le symbole puis « / nuit »', () => {
    expect(prixParNuit(8000, 'en')).toBe('80 $ / nuit');
  });
  it('convertit en francs avec le même arrondi que l’API', () => {
    expect(convertir(24000, 23181300)).toBe(556352);
  });
  it('ne montre les centimes que s’il y en a', () => {
    expect(formaterDollars(4550, 'en')).toBe('45.50 $');
  });
});
