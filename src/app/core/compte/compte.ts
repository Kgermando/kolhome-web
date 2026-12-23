import { HttpClient } from '@angular/common/http';
import { Service, inject, signal } from '@angular/core';
import { Observable, map, of, tap } from 'rxjs';
import { LANGUE } from '../langue/langue';

export interface Utilisateur {
  id: string;
  role: 'client' | 'proprietaire' | 'equipe' | 'admin';
  nom: string;
  telephone: string;
}

/** Le compte connecté. La session est dans un cookie que JavaScript ne peut pas lire. */
@Service()
export class Compte {
  private readonly http = inject(HttpClient);
  private readonly langue = inject(LANGUE);
  /** undefined tant que l'API n'a pas répondu, null si personne n'est connecté. */
  private readonly etat = signal<Utilisateur | null | undefined>(undefined);
  readonly utilisateur = this.etat.asReadonly();

  charger(): Observable<Utilisateur | null> {
    const connu = this.etat();
    if (connu !== undefined) {
      return of(connu);
    }
    return this.retenir(this.http.get<{ utilisateur: Utilisateur | null }>('/api/v1/auth/moi'));
  }

  connecter(telephone: string, motDePasse: string): Observable<Utilisateur | null> {
    return this.retenir(
      this.http.post<{ utilisateur: Utilisateur }>('/api/v1/auth/connexion', {
        telephone,
        motDePasse,
      }),
    );
  }

  inscrire(nom: string, telephone: string, motDePasse: string): Observable<Utilisateur | null> {
    return this.retenir(
      this.http.post<{ utilisateur: Utilisateur }>('/api/v1/auth/inscription', {
        nom,
        telephone,
        motDePasse,
        langue: this.langue,
      }),
    );
  }

  /** Sans numéro, l'API répond « telephone_requis » pour un nouveau compte. */
  google(jeton: string, telephone = ''): Observable<Utilisateur | null> {
    return this.retenir(
      this.http.post<{ utilisateur: Utilisateur }>('/api/v1/auth/google', {
        jeton,
        telephone,
        langue: this.langue,
      }),
    );
  }

  changerMotDePasse(ancien: string, nouveau: string): Observable<void> {
    return this.http.put<void>('/api/v1/auth/mot-de-passe', { ancien, nouveau });
  }

  deconnecter(): Observable<void> {
    return this.http
      .post<void>('/api/v1/auth/deconnexion', null)
      .pipe(tap(() => this.etat.set(null)));
  }

  /** La session n'est plus valable côté serveur. */
  oublier(): void {
    this.etat.set(null);
  }

  private retenir(
    reponse: Observable<{ utilisateur: Utilisateur | null }>,
  ): Observable<Utilisateur | null> {
    return reponse.pipe(
      map((r) => r.utilisateur),
      tap((u) => this.etat.set(u)),
    );
  }
}
