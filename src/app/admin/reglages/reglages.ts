import { HttpClient, httpResource } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { Action, messageApi } from '../../core/gestion/action';
import { OperateurReglage } from '../../core/gestion/gestion';
import { Parametres } from '../../core/api/reservation';
import { Seo } from '../../core/seo/seo';
import { Bouton } from '../../ui/bouton/bouton';

interface Reglages {
  reglages: Parametres['reglages'];
  operateurs: OperateurReglage[];
}

/** Numéro WhatsApp de KolHome et numéros marchands montrés aux clients. */
@Component({
  selector: 'app-reglages',
  imports: [Bouton],
  templateUrl: './reglages.html',
  styleUrl: './reglages.scss',
})
export class ReglagesAdmin {
  private readonly http = inject(HttpClient);
  protected readonly donnees = httpResource<Reglages>(() => '/api/v1/admin/reglages');
  protected readonly messageApi = messageApi;
  protected readonly action = new Action();

  constructor() {
    inject(Seo).prive($localize`:@@admin.reglages.reglages:Réglages`);
  }

  private valeur(id: string): string {
    return (document.getElementById(id) as HTMLInputElement | null)?.value ?? '';
  }

  protected async whatsapp(): Promise<void> {
    await this.action.lancer(
      () => this.http.put('/api/v1/admin/reglages/whatsapp', { numero: this.valeur('whatsapp') }),
      $localize`:@@admin.reglages.numero-whatsapp-enregistre:Numéro WhatsApp enregistré.`,
    );
    this.donnees.reload();
  }

  protected async operateur(o: OperateurReglage): Promise<void> {
    await this.action.lancer(
      () =>
        this.http.put(`/api/v1/admin/reglages/operateurs/${o.code}`, {
          numero: this.valeur(`numero-${o.code}`),
          nomMarchand: this.valeur(`nom-${o.code}`),
        }),
      $localize`:@@admin.reglages.operateur-enregistre:${o.nom}:operateur: enregistré.`,
    );
    this.donnees.reload();
  }
}
