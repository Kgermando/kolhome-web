import { enTetesRelais } from './relais-api';

describe('enTetesRelais', () => {
  it("remplace « host » par celui de l'API et garde l'adresse du site", () => {
    const cible = new URL('https://kolhome-api-production.up.railway.app/api/v1/parametres');
    const entetes = enTetesRelais({ host: 'kolhome.example', cookie: 'kh_session=x' }, cible);
    expect(entetes.host).toBe('kolhome-api-production.up.railway.app');
    expect(entetes['x-forwarded-host']).toBe('kolhome.example');
    expect(entetes.cookie).toBe('kh_session=x');
  });
});
