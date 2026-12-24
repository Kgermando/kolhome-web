import { ligneJournal } from './journal';

describe('ligneJournal', () => {
  const date = new Date('2026-12-24T08:00:00Z');
  const base = { methode: 'GET', chemin: '/fr/', statut: 200, dureeMs: 12.4, ip: '41.243.0.1' };

  it('écrit une ligne lisible avec le niveau selon le statut', () => {
    expect(ligneJournal(base, date)).toBe(
      'time=2026-12-24T08:00:00.000Z level=INFO msg=requête methode=GET chemin=/fr/ statut=200 duree=12ms ip=41.243.0.1',
    );
    expect(ligneJournal({ ...base, statut: 404 }, date)).toContain('level=WARN');
    expect(ligneJournal({ ...base, statut: 502 }, date)).toContain('level=ERROR');
  });
});
