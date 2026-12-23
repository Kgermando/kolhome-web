import { dureeDeCache } from './fichiers';

describe('dureeDeCache', () => {
  it('garde un an les fichiers dont le nom contient une empreinte', () => {
    expect(dureeDeCache('/fr/chunk-BEVye6_T.js')).toContain('immutable');
    expect(dureeDeCache('/fr/polices/poppins-400-v1.woff2')).toContain('immutable');
  });
  it('fait toujours vérifier les fichiers de la PWA', () => {
    for (const f of ['ngsw-worker.js', 'ngsw.json', 'index.csr.html', 'manifest.webmanifest']) {
      expect(dureeDeCache(`/fr/${f}`)).toBe('no-cache');
    }
  });
});
