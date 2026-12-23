import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { LANGUE } from '../langue/langue';
import { Quartier } from './quartier';

@Service()
export class QuartiersApi {
  private readonly http = inject(HttpClient);
  private readonly langue = inject(LANGUE);

  lister(): Observable<Quartier[]> {
    return this.http.get<Quartier[]>('/api/v1/quartiers', { params: { langue: this.langue } });
  }
}
