/** Types des espaces admin et propriétaire, tels que l'API les renvoie. */
import { Equipement, Piece, TypeLogement } from '../api/logement';
import { Montant, Paiement, Reservation, StatutReservation } from '../api/reservation';

export type StatutAnnonce = 'brouillon' | 'soumis' | 'publie' | 'suspendu' | 'archive';

export interface Personne {
  id: string;
  nom: string;
  telephone: string;
}

export interface PhotoAnnonce {
  id: string;
  piece: Piece | null;
  chemin: string;
}

export interface Annonce {
  id: string;
  slug: string;
  statut: StatutAnnonce;
  type: TypeLogement;
  nom: string;
  description: string;
  quartier: { slug: string; nom: string };
  chambres: number;
  capacite: number;
  prixNuitCents: number;
  commissionBps: number | null;
  verifie: boolean;
  exemple: boolean;
  remarque: string | null;
  proprietaire: Personne;
  equipements: Equipement[];
  photos: PhotoAnnonce[];
  traductions: TraductionAnnonce[];
}

export type LangueTraduite = 'en' | 'sw';

/** Texte anglais ou swahili d'une annonce. Sans traduction, le site montre le français. */
/** Une page de la liste des annonces. */
export interface ListeAnnonces {
  annonces: Annonce[];
  total: number;
  page: number;
  pages: number;
}

export interface TraductionAnnonce {
  langue: LangueTraduite;
  nom: string;
  description: string;
  relue: boolean;
  /** Le texte français a changé depuis. */
  aRevoir: boolean;
}

export interface SaisieAnnonce {
  type: TypeLogement;
  nom: string;
  description: string;
  quartier: string;
  chambres: number;
  capacite: number;
  prixNuitCents: number;
  equipements: Equipement[];
}

export interface PaiementAVerifier extends Paiement {
  id: string;
  reservationId: string;
  reservation: string;
  statutReservation: StatutReservation;
  logement: string;
  arrivee: string;
  client: Personne;
}

export interface RemboursementAFaire {
  id: string;
  reservationId: string;
  reservation: string;
  client: Personne;
  montantCents: number;
  motif: string;
  creeLe: string;
}

export interface ReservationEquipe extends Reservation {
  client: Personne;
  proprietaire: Personne;
  commissionCents: number;
  partProprietaireCents: number;
  reversee: boolean;
}

export interface ReservationEquipeDetail extends ReservationEquipe {
  solde?: Montant;
  paiements: Paiement[];
  remboursements: { montantCents: number; statut: 'a_faire' | 'fait' }[];
  annulable: boolean;
}

export interface ReservationProprietaire {
  id: string;
  reference: string;
  statut: StatutReservation;
  logement: string;
  client: string;
  arrivee: string;
  depart: string;
  personnes: number;
  totalCents: number;
  commissionCents: number;
  partProprietaireCents: number;
  reversee: boolean;
}

export interface AReverser {
  proprietaire: Personne;
  reservations: number;
  montantCents: number;
}

export interface Reversement {
  id: string;
  proprietaire: string;
  montantCents: number;
  operateur: string;
  reference: string;
  reservations: number;
  creeLe: string;
}

export interface TauxHistorique {
  id: string;
  jour: string;
  cdfParUsdE4: number;
  source: 'automatique' | 'manuelle';
  statut: 'valide' | 'suspect' | 'refuse';
  auteur: string | null;
  creeLe: string;
}

export interface OperateurReglage {
  code: string;
  nom: string;
  numero: string | null;
  nomMarchand: string | null;
}

export interface Arrivee {
  reservationId: string;
  arrivee: string;
  logement: string;
  client: string;
  telephone: string;
  personnes: number;
}

export interface TableauAdmin {
  paiementsAVerifier: number;
  remboursementsAFaire: number;
  annoncesAVerifier: number;
  soldesEnRetard: number;
  tauxSuspects: number;
  proprietairesAPayer: number;
  logementsPublies: number;
  sejoursMois: number;
  encaisseMoisCents: number;
  commissionMoisCents: number;
  arrivees: Arrivee[];
}

export interface TableauProprietaire {
  aRecevoirCents: number;
  recuCents: number;
  sejoursAVenir: number;
  logementsPublies: number;
  annoncesACorriger: number;
}

export interface DateBloquee {
  id: string;
  debut: string;
  fin: string;
  client: boolean;
}

export interface Compte {
  id: string;
  role: 'client' | 'proprietaire' | 'equipe' | 'admin';
  nom: string;
  telephone: string;
}

/** Un compte vu par l'admin (page Comptes). */
export interface CompteGere extends Compte {
  actif: boolean;
  creeLe: string;
  derniereConnexion: string | null;
}

export interface ListeComptes {
  comptes: CompteGere[];
  total: number;
  page: number;
  pages: number;
}

/** Une ligne du journal : auteur null pour une tentative de connexion sans compte reconnu. */
export interface EntreeJournal {
  id: string;
  creeLe: string;
  auteur: { id: string; nom: string; role: Compte['role'] } | null;
  action: string;
  statut: number;
  cible: string | null;
  detail: string;
  ip: string;
}

export interface ListeJournal {
  entrees: EntreeJournal[];
  total: number;
  page: number;
  pages: number;
}
