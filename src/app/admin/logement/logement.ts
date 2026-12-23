import { HttpClient } from '@angular/common/http';
import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Action, messageApi } from '../../core/gestion/action';
import { AnnoncesApi } from '../../core/gestion/annonces-api';
import { DollarsPipe } from '../../core/gestion/dollars';
import { Annonce, SaisieAnnonce, StatutAnnonce } from '../../core/gestion/gestion';
import { pourcentage } from '../../core/gestion/libelles';
import { injecterAdmin } from '../../core/compte/admin';
import { Seo } from '../../core/seo/seo';
import { Bouton } from '../../ui/bouton/bouton';
import { Confirmer } from '../../espace/confirmer/confirmer';
import { FormulaireAnnonce } from '../../espace/formulaire-annonce/formulaire-annonce';
import { PhotosAnnonce } from '../../espace/photos-annonce/photos-annonce';
import { StatutAnnonceEtiquette } from '../../espace/statut-annonce/statut-annonce';
import { TraductionAnnonce } from '../traduction-annonce/traduction-annonce';

/** Message affiché après chaque changement de statut. */
const MESSAGES_STATUT: Record<StatutAnnonce, string> = {
  publie: $localize`:@@admin.logement.statut-publie:Annonce en ligne.`,
  suspendu: $localize`:@@admin.logement.statut-suspendu:Annonce suspendue.`,
  brouillon: $localize`:@@admin.logement.statut-brouillon:Annonce renvoyée au propriétaire.`,
  archive: $localize`:@@admin.logement.statut-archive:Logement archivé.`,
  soumis: $localize`:@@admin.logement.statut-soumis:Annonce envoyée à KolHome.`,
};

/** Vérification et publication d'un logement par l'équipe. */
@Component({
  selector: 'app-logement-admin',
  imports: [
    RouterLink,
    DollarsPipe,
    Bouton,
    Confirmer,
    FormulaireAnnonce,
    PhotosAnnonce,
    StatutAnnonceEtiquette,
    TraductionAnnonce,
  ],
  templateUrl: './logement.html',
  styleUrl: './logement.scss',
})
export class LogementAdmin {
  readonly id = input.required<string>();
  private readonly api = inject(AnnoncesApi);
  private readonly http = inject(HttpClient);
  protected readonly ressource = this.api.ressourceUne(this.id);
  protected readonly messageApi = messageApi;
  protected readonly pourcentage = pourcentage;
  protected readonly Math = Math;
  protected readonly action = new Action();
  protected readonly admin = injecterAdmin();
  protected readonly remarque = signal('');
  protected readonly commission = linkedSignal(() =>
    this.ressource.hasValue() ? String((this.ressource.value().commissionBps ?? 1500) / 100) : '15',
  );
  /** Ce qui manque avant de publier. */
  protected readonly manques = computed(() => {
    if (!this.ressource.hasValue()) {
      return [];
    }
    const a = this.ressource.value();
    return [
      ...(a.photos.length ? [] : [$localize`:@@admin.logement.moins-photo:au moins une photo`]),
      ...(a.exemple || a.commissionBps
        ? []
        : [$localize`:@@admin.logement.commission:la commission`]),
      ...(a.exemple || a.verifie
        ? []
        : [
            $localize`:@@admin.logement.visite-logement-badge-verifie:la visite du logement (badge « Vérifié »)`,
          ]),
    ];
  });

  constructor() {
    inject(Seo).prive($localize`:@@admin.logement.logement:Logement`);
  }

  protected actualiser(a: Annonce | undefined): void {
    if (a) {
      this.ressource.set(a);
    }
  }

  protected lire(champ: 'remarque' | 'commission', evenement: Event): void {
    this[champ].set((evenement.target as HTMLInputElement).value);
  }

  protected async enregistrer(saisie: SaisieAnnonce): Promise<void> {
    this.actualiser(
      await this.action.lancer(
        () => this.api.modifier(this.id(), saisie),
        $localize`:@@admin.logement.logement-enregistre:Logement enregistré.`,
      ),
    );
  }

  protected async fixerCommission(): Promise<void> {
    const bps = Math.round(Number(this.commission().replace(',', '.')) * 100);
    this.actualiser(
      await this.action.lancer(
        () =>
          this.http.put<Annonce>(`${this.api.racine}/logements/${this.id()}/commission`, {
            commissionBps: bps,
          }),
        $localize`:@@admin.logement.commission-enregistree:Commission enregistrée.`,
      ),
    );
  }

  protected async verifier(verifie: boolean): Promise<void> {
    this.actualiser(
      await this.action.lancer(
        () =>
          this.http.put<Annonce>(`${this.api.racine}/logements/${this.id()}/verification`, {
            verifie,
          }),
        verifie
          ? $localize`:@@admin.logement.badge-verifie-par-kolhome:Badge « Vérifié par KolHome » donné.`
          : $localize`:@@admin.logement.badge-retire:Badge retiré.`,
      ),
    );
  }

  protected async changerStatut(statut: StatutAnnonce): Promise<void> {
    const message = MESSAGES_STATUT[statut];
    this.actualiser(
      await this.action.lancer(
        () =>
          this.http.put<Annonce>(`${this.api.racine}/logements/${this.id()}/statut`, {
            statut,
            remarque: this.remarque(),
          }),
        message,
      ),
    );
  }
}
