import { enTetesRelais, ipVisiteur } from './relais-api';

describe('relais vers l’API', () => {
  const req = {
    protocol: 'http',
    socket: { remoteAddress: '10.0.0.5' },
    headers: {
      host: 'kolhome-drc.com',
      cookie: 'kh_session=x',
      'x-forwarded-for': '1.2.3.4, 41.243.0.1',
      'x-forwarded-proto': 'https',
      connection: 'keep-alive',
    },
  } as never;

  it("garde l'IP ajoutée par l'hébergeur, pas celle que le client pourrait inventer", () => {
    expect(ipVisiteur(req)).toBe('41.243.0.1');
  });

  it("retire « host » et les en-têtes de saut, garde le cookie et l'adresse du site", () => {
    const entetes = enTetesRelais(req);
    expect(entetes.get('host')).toBeNull();
    expect(entetes.get('connection')).toBeNull();
    expect(entetes.get('cookie')).toBe('kh_session=x');
    expect(entetes.get('x-forwarded-host')).toBe('kolhome-drc.com');
    expect(entetes.get('x-forwarded-proto')).toBe('https');
    expect(entetes.get('x-real-ip')).toBe('41.243.0.1');
  });
});
