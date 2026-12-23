import { Signal, computed, inject } from '@angular/core';
import { Compte } from './compte';

/**
 * Vrai pour l'admin, faux pour un membre de l'équipe. L'API refuse de toute façon à l'équipe
 * les commissions, la publication, les versements, les comptes, les taux et les réglages :
 * ceci ne sert qu'à ne pas montrer des boutons inutiles.
 */
export function injecterAdmin(): Signal<boolean> {
  const compte = inject(Compte);
  return computed(() => compte.utilisateur()?.role === 'admin');
}
