import { encodageAccepte } from './compresses';

describe('encodageAccepte', () => {
  it('préfère Brotli, puis gzip', () => {
    expect(encodageAccepte('gzip, deflate, br, zstd')).toBe('br');
    expect(encodageAccepte('gzip, deflate')).toBe('gzip');
  });
  it('ne compresse pas sans accord du navigateur', () => {
    expect(encodageAccepte(undefined)).toBeNull();
    expect(encodageAccepte('identity')).toBeNull();
    expect(encodageAccepte('brotli-like')).toBeNull();
  });
});
