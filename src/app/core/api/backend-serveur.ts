import { FetchBackend, HttpBackend, HttpEvent, HttpRequest } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { adresseApi } from '../../../serveur/configuration';

/**
 * Pendant le rendu serveur, envoie les appels /api directement à l'API Go (API_URL).
 * Le reste du code garde des adresses relatives, identiques côté navigateur.
 */
@Injectable()
export class BackendServeur implements HttpBackend {
  private readonly fetch = inject(FetchBackend);
  private readonly api = adresseApi();

  handle(requete: HttpRequest<unknown>): Observable<HttpEvent<unknown>> {
    const url = new URL(requete.url, this.api);
    if (!url.pathname.startsWith('/api/')) {
      return this.fetch.handle(requete);
    }
    return this.fetch.handle(requete.clone({ url: this.api + url.pathname + url.search }));
  }
}
