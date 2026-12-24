import { adresseApi, adresseSite, hotesAutorises } from './configuration';

describe('configuration du serveur', () => {
  it('prend les adresses locales sans aucune variable', () => {
    expect(adresseApi({})).toBe('http://localhost:8090');
    expect(adresseSite({})).toBe('http://localhost:4000');
    expect(hotesAutorises({})).toEqual(['localhost', '127.0.0.1']);
  });

  it('se remplit seule sur Railway', () => {
    const railway = { RAILWAY_ENVIRONMENT_NAME: 'production', RAILWAY_PUBLIC_DOMAIN: 'kolhome-web-production.up.railway.app' };
    expect(adresseApi(railway)).toBe('https://kolhome-api-production.up.railway.app');
    expect(adresseSite(railway)).toBe('https://kolhome-web-production.up.railway.app');
    expect(hotesAutorises(railway)).toEqual([
      'kolhome-web-production.up.railway.app',
      'localhost',
      '127.0.0.1',
      'healthcheck.railway.app',
    ]);
  });

  it('garde les valeurs données, avec leur nom de domaine', () => {
    const env = { RAILWAY_PUBLIC_DOMAIN: 'kolhome-web-production.up.railway.app', SITE_URL: 'https://kolhome.cd/', API_URL: 'http://api.railway.internal:8090' };
    expect(adresseApi(env)).toBe('http://api.railway.internal:8090');
    expect(adresseSite(env)).toBe('https://kolhome.cd');
    expect(hotesAutorises(env)).toContain('kolhome.cd');
    expect(hotesAutorises(env)).toContain('kolhome-web-production.up.railway.app');
  });
});
