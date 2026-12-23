import { ajouterJours, joursDuMois, moisSuivant, nuitPrise, sejourLibre } from './dates';

const occupees = [{ debut: '2026-12-24', fin: '2026-12-26' }];

describe('dates', () => {
  it('laisse libre le jour du départ', () => {
    expect(nuitPrise('2026-12-25', occupees)).toBe(true);
    expect(nuitPrise('2026-12-26', occupees)).toBe(false);
  });
  it('accepte un séjour qui touche un autre sans le chevaucher', () => {
    expect(sejourLibre('2026-12-22', '2026-12-24', occupees)).toBe(true);
    expect(sejourLibre('2026-12-26', '2026-12-28', occupees)).toBe(true);
    expect(sejourLibre('2026-12-23', '2026-12-25', occupees)).toBe(false);
    expect(sejourLibre('2026-12-20', '2026-12-30', occupees)).toBe(false);
  });
  it('passe les mois et les années', () => {
    expect(ajouterJours('2026-12-31', 1)).toBe('2027-01-01');
    expect(moisSuivant('2026-12', 1)).toBe('2027-01');
    expect(moisSuivant('2027-01', -1)).toBe('2026-12');
    expect(joursDuMois('2028-02').jours.length).toBe(29);
    expect(joursDuMois('2026-12').vides).toBe(1);
  });
});
