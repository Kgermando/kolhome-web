import { HttpClient, httpResource } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Devis, Devise, Parametres, Reservation, ReservationDetail } from '../api/reservation';
import { Jour, Periode } from '../dates/dates';
import { LANGUE } from '../langue/langue';

export interface DemandeReservation {
  logement: string;
  arrivee: Jour;
  depart: Jour;
  personnes: number;
}

export interface DeclarationPaiement {
  operateur: string;
  reference: string;
  devise: Devise;
}

/** Les méthodes « ressource… » s'appellent dans un contexte d'injection (champ de composant). */
@Service()
export class ReservationsApi {
  private readonly http = inject(HttpClient);
  private readonly params = { langue: inject(LANGUE) };

  /** Sans slug (rendu serveur, page en erreur), rien n'est demandé. */
  ressourceDatesPrises(slug: () => string | undefined) {
    return httpResource<Periode[]>(
      () => {
        const s = slug();
        return s ? `/api/v1/logements/${s}/dates-prises` : undefined;
      },
      { defaultValue: [] },
    );
  }

  ressourceDevis(demande: () => { slug: string; arrivee: Jour; depart: Jour } | undefined) {
    return httpResource<Devis>(() => {
      const d = demande();
      return (
        d && {
          url: `/api/v1/logements/${d.slug}/devis`,
          params: { arrivee: d.arrivee, depart: d.depart },
        }
      );
    });
  }

  ressourceParametres() {
    return httpResource<Parametres>(() => '/api/v1/parametres');
  }

  ressourceListe() {
    return httpResource<Reservation[]>(() => ({
      url: '/api/v1/reservations',
      params: this.params,
    }));
  }

  ressourceDetail(id: () => string) {
    return httpResource<ReservationDetail>(() => ({
      url: `/api/v1/reservations/${id()}`,
      params: this.params,
    }));
  }

  creer(demande: DemandeReservation): Observable<ReservationDetail> {
    return this.http.post<ReservationDetail>('/api/v1/reservations', demande, {
      params: this.params,
    });
  }

  declarerPaiement(id: string, paiement: DeclarationPaiement): Observable<ReservationDetail> {
    return this.http.post<ReservationDetail>(`/api/v1/reservations/${id}/paiements`, paiement, {
      params: this.params,
    });
  }

  annuler(id: string): Observable<ReservationDetail> {
    return this.http.post<ReservationDetail>(`/api/v1/reservations/${id}/annulation`, null, {
      params: this.params,
    });
  }
}
