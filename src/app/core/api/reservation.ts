import { Jour } from '../dates/dates';

export type StatutReservation =
  'attente_acompte' | 'acompte_a_verifier' | 'confirmee' | 'annulee' | 'expiree' | 'rejetee';
export type TypePaiement = 'acompte' | 'solde';
export type Devise = 'USD' | 'CDF';

export interface Montant {
  cents: number;
  cdf: number | null;
}

export interface Devis {
  nuits: number;
  prixNuitCents: number;
  total: Montant;
  acompte: Montant;
  solde: Montant;
  soldeAvant: Jour;
  jourTaux: Jour | null;
}

export interface Reservation {
  id: string;
  reference: string;
  statut: StatutReservation;
  logement: { slug: string; nom: string; quartier: string };
  arrivee: Jour;
  depart: Jour;
  personnes: number;
  total: Montant;
  acompte: Montant;
  soldeAvant: Jour;
  jourTaux: Jour | null;
  expireLe: string;
  creeLe: string;
}

export interface Paiement {
  type: TypePaiement;
  operateur: string;
  reference: string;
  devise: Devise;
  montant: Montant;
  statut: 'a_verifier' | 'confirme' | 'rejete';
  motifRejet: string | null;
  declareLe: string;
}

export interface ReservationDetail extends Reservation {
  solde: Montant;
  paiements: Paiement[];
  aPayer: { type: TypePaiement; montant: Montant } | null;
  remboursements: { montantCents: number; statut: 'a_faire' | 'fait' }[];
  annulation: { possible: boolean; remboursementCents: number };
}

export interface Parametres {
  reglages: {
    blocageMinutes: number;
    acomptePct: number;
    remboursementTotalHeures: number;
    remboursementPartielHeures: number;
    remboursementPartielPct: number;
    heureArrivee: number;
    whatsapp: string | null;
  };
  googleClientId: string;
  operateurs: { code: string; nom: string; numero: string; nomMarchand: string | null }[];
}
