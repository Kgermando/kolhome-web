import { Utilisateur } from './compte';

export const PAGE_COMPTE = '/compte/reservations';

const ACCUEILS: Record<Utilisateur['role'], string> = {
  admin: '/admin',
  equipe: '/admin',
  proprietaire: '/proprietaire',
  client: PAGE_COMPTE,
};

export function accueilDe(role: Utilisateur['role']): string {
  return ACCUEILS[role];
}

/** N'accepte qu'une adresse de ce site : « //autre-site.com » est refusé. */
export function adresseRetour(
  retour: string | undefined,
  role: Utilisateur['role'] = 'client',
): string {
  return retour && /^\/(?![/\\])/.test(retour) ? retour : accueilDe(role);
}
