import { RenderMode, ServerRoute } from '@angular/ssr';

// Pages publiques : RenderMode.Server. Espaces privés : RenderMode.Client, avec « noindex ».
// Les codes 301, 404, 410 et 503 des pages sont fixés par leur résolveur (core/api/reponse-http.ts).
const PRIVE = {
  renderMode: RenderMode.Client,
  headers: { 'X-Robots-Tag': 'noindex', 'Cache-Control': 'no-cache' },
} as const;

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Server },
  { path: 'logements', renderMode: RenderMode.Server },
  { path: 'kolwezi/:quartier', renderMode: RenderMode.Server },
  { path: 'logement/:slug', renderMode: RenderMode.Server },
  { path: 'contact', renderMode: RenderMode.Server },
  { path: 'connexion', ...PRIVE },
  { path: 'inscription', ...PRIVE },
  { path: 'reserver/:slug', ...PRIVE },
  { path: 'compte', ...PRIVE },
  { path: 'compte/**', ...PRIVE },
  { path: 'admin', ...PRIVE },
  { path: 'admin/**', ...PRIVE },
  { path: 'proprietaire', ...PRIVE },
  { path: 'proprietaire/**', ...PRIVE },
  { path: '**', renderMode: RenderMode.Server, status: 404 },
];
