import { HttpClient, httpResource } from '@angular/common/http';
import { Injectable, InjectionToken, inject } from '@angular/core';
import { Observable } from 'rxjs';
import {
  Annonce,
  LangueTraduite,
  ListeAnnonces,
  SaisieAnnonce,
  TraductionAnnonce,
} from './gestion';

/** « /api/v1/admin » ou « /api/v1/proprietaire » : les deux espaces partagent les mêmes routes d'annonce. */
export const RACINE_ESPACE = new InjectionToken<string>('RACINE_ESPACE');

/** Fourni par chaque espace, dans ses routes. */
@Injectable()
export class AnnoncesApi {
  private readonly http = inject(HttpClient);
  readonly racine = inject(RACINE_ESPACE);

  /** Une page de la liste. Le routeur donne undefined quand le paramètre manque dans l'adresse. */
  ressourceListe(statut: () => string | undefined, page: () => number) {
    return httpResource<ListeAnnonces>(() => ({
      url: `${this.racine}/logements`,
      params: { statut: statut() ?? '', page: page() },
    }));
  }

  ressourceUne(id: () => string) {
    return httpResource<Annonce>(() => `${this.racine}/logements/${id()}`);
  }

  creer(saisie: SaisieAnnonce & { proprietaire?: string }): Observable<Annonce> {
    return this.http.post<Annonce>(`${this.racine}/logements`, saisie);
  }

  modifier(id: string, saisie: SaisieAnnonce): Observable<Annonce> {
    return this.http.put<Annonce>(`${this.racine}/logements/${id}`, saisie);
  }

  changerPrix(id: string, prixNuitCents: number): Observable<Annonce> {
    return this.http.put<Annonce>(`${this.racine}/logements/${id}/prix`, { prixNuitCents });
  }

  ajouterPhoto(id: string, photo: Blob, piece: string): Observable<Annonce> {
    const corps = new FormData();
    corps.append('piece', piece);
    corps.append('photo', photo, 'photo.jpg');
    return this.http.post<Annonce>(`${this.racine}/logements/${id}/photos`, corps);
  }

  retirerPhoto(id: string, photo: string): Observable<Annonce> {
    return this.http.delete<Annonce>(`${this.racine}/logements/${id}/photos/${photo}`);
  }

  /** Un nom vide retire la traduction. Réservé à l'équipe KolHome. */
  traduire(
    id: string,
    langue: LangueTraduite,
    t: Pick<TraductionAnnonce, 'nom' | 'description' | 'relue'>,
  ): Observable<Annonce> {
    return this.http.put<Annonce>(`${this.racine}/logements/${id}/traductions/${langue}`, t);
  }

  mettreEnPremier(id: string, photo: string): Observable<Annonce> {
    return this.http.put<Annonce>(`${this.racine}/logements/${id}/photos/${photo}/premiere`, null);
  }
}
