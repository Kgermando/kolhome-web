import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ListeLogements, LogementDetail } from '../api/logement';
import { LANGUE } from '../langue/langue';

export interface FiltreLogements {
  quartier?: string;
  prix?: string | null;
  page?: string | null;
}

@Service()
export class LogementsApi {
  private readonly http = inject(HttpClient);
  private readonly langue = inject(LANGUE);

  lister({ quartier, prix, page }: FiltreLogements): Observable<ListeLogements> {
    const params = {
      langue: this.langue,
      ...(quartier && { quartier }),
      ...(prix && { prix }),
      ...(page && { page }),
    };
    return this.http.get<ListeLogements>('/api/v1/logements', { params });
  }

  trouver(slug: string): Observable<LogementDetail> {
    return this.http.get<LogementDetail>(`/api/v1/logements/${encodeURIComponent(slug)}`, {
      params: { langue: this.langue },
    });
  }
}
