import { httpResource } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { messageApi } from '../../core/gestion/action';
import { DollarsPipe } from '../../core/gestion/dollars';
import { Reversement } from '../../core/gestion/gestion';
import { Seo } from '../../core/seo/seo';

@Component({
  selector: 'app-versements-proprietaire',
  imports: [DatePipe, DollarsPipe],
  templateUrl: './versements.html',
  styleUrl: './versements.scss',
})
export class VersementsProprietaire {
  protected readonly liste = httpResource<Reversement[]>(() => '/api/v1/proprietaire/reversements');
  protected readonly messageApi = messageApi;

  constructor() {
    inject(Seo).prive($localize`:@@proprietaire.versements.versements-recus:Versements reçus`);
  }
}
