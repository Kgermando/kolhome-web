import { adresseApi, adresseSite, portSite } from './configuration';

describe('adresseApi', () => {
  it("prend l'API locale sans variable", () => {
    expect(adresseApi({})).toBe('http://localhost:8090');
  });

  it('complète un nom de machine du réseau privé avec http et le port 8090', () => {
    expect(adresseApi({ API_URL: 'kolhome-api.railway.internal' })).toBe('http://kolhome-api.railway.internal:8090');
    expect(adresseApi({ API_URL: 'kolhome-api.railway.internal:4000' })).toBe('http://kolhome-api.railway.internal:4000');
    expect(adresseApi({ API_URL: 'http://kolhome-api.railway.internal:8090/' })).toBe('http://kolhome-api.railway.internal:8090');
    expect(adresseApi({ API_URL: 'localhost' })).toBe('http://localhost:8090');
  });

  it('garde une adresse publique en https sans port', () => {
    expect(adresseApi({ API_URL: 'kolhome-api-production.up.railway.app' })).toBe('https://kolhome-api-production.up.railway.app');
    expect(adresseApi({ API_URL: 'https://kolhome-api-production.up.railway.app/' })).toBe('https://kolhome-api-production.up.railway.app');
  });
});

describe('adresseSite et portSite', () => {
  it('lisent SITE_URL et PORT, sinon les valeurs locales', () => {
    expect(adresseSite({})).toBe('http://localhost:4000');
    expect(adresseSite({ SITE_URL: 'https://kolhome-drc.com/' })).toBe('https://kolhome-drc.com');
    expect(adresseSite({ SITE_URL: 'https://kolhome-drc.com, https://kolhome-web-production.up.railway.app' })).toBe(
      'https://kolhome-drc.com',
    );
    expect(portSite({})).toBe('4000');
    expect(portSite({ PORT: '8080' })).toBe('8080');
  });
});
