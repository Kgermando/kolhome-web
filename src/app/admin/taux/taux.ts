import { HttpClient, httpResource } from '@angular/common/http';
import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Action, codeApi, messageApi } from '../../core/gestion/action';
import { TauxHistorique } from '../../core/gestion/gestion';
import { ETATS_TAUX } from '../../core/gestion/libelles';
import { Seo } from '../../core/seo/seo';
import { Bouton } from '../../ui/bouton/bouton';

/** Taux BCC : historique, taux suspects à valider, saisie quand bcc.cd ne répond pas. */
@Component({
  selector: 'app-taux-admin',
  imports: [DatePipe, DecimalPipe, Bouton],
  templateUrl: './taux.html',
  styleUrl: './taux.scss',
})
export class TauxAdmin {
  private readonly http = inject(HttpClient);
  protected readonly liste = httpResource<TauxHistorique[]>(() => '/api/v1/admin/taux');
  protected readonly messageApi = messageApi;
  protected readonly action = new Action();
  protected readonly saisie = signal('');
  /** Vrai après un refus pour écart de plus de 5 % : la saisie suivante confirme. */
  protected readonly aConfirmer = signal(false);

  constructor() {
    inject(Seo).prive($localize`:@@admin.taux.taux-change:Taux de change`);
  }

  protected lire(evenement: Event): void {
    this.saisie.set((evenement.target as HTMLInputElement).value);
    this.aConfirmer.set(false);
  }

  protected async enregistrer(): Promise<void> {
    const francs = Number(this.saisie().replace(/\s/g, '').replace(',', '.'));
    const corps = { cdfParUsdE4: Math.round(francs * 10_000), confirme: this.aConfirmer() };
    await this.action.lancer(
      () => this.http.post('/api/v1/admin/taux', corps),
      $localize`:@@admin.taux.taux-enregistre-aujourd-hui:Taux enregistré pour aujourd’hui.`,
    );
    this.aConfirmer.set(this.action.code() === 'taux_ecart');
    if (!this.action.erreur()) {
      this.saisie.set('');
      this.liste.reload();
    }
  }

  protected async decider(t: TauxHistorique, accepte: boolean): Promise<void> {
    await this.action.lancer(
      () => this.http.put(`/api/v1/admin/taux/${t.id}`, { accepte }),
      accepte
        ? $localize`:@@admin.taux.taux-accepte:Taux accepté.`
        : $localize`:@@admin.taux.taux-refuse:Taux refusé.`,
    );
    this.liste.reload();
  }

  protected readonly codeApi = codeApi;
  protected readonly etats = ETATS_TAUX;

  protected source(t: TauxHistorique): string {
    return t.source === 'automatique'
      ? $localize`:@@admin.taux.source-bcc:Relevé sur bcc.cd`
      : $localize`:@@admin.taux.source-saisi:Saisi par ${t.auteur}:auteur:`;
  }
}
