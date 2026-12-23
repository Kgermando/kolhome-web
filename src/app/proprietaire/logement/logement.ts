import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Action, messageApi } from '../../core/gestion/action';
import { AnnoncesApi } from '../../core/gestion/annonces-api';
import { DollarsPipe } from '../../core/gestion/dollars';
import { Annonce, SaisieAnnonce } from '../../core/gestion/gestion';
import { pourcentage } from '../../core/gestion/libelles';
import { Seo } from '../../core/seo/seo';
import { Bouton } from '../../ui/bouton/bouton';
import { Confirmer } from '../../espace/confirmer/confirmer';
import { DatesBloquees } from '../../espace/dates-bloquees/dates-bloquees';
import { FormulaireAnnonce } from '../../espace/formulaire-annonce/formulaire-annonce';
import { PhotosAnnonce } from '../../espace/photos-annonce/photos-annonce';
import { StatutAnnonceEtiquette } from '../../espace/statut-annonce/statut-annonce';

const EXPLICATIONS: Record<string, string> = {
  brouillon: $localize`:@@proprietaire.logement.completez-description-photos-puis:Complétez la description et les photos, puis envoyez à KolHome.`,
  soumis: $localize`:@@proprietaire.logement.kolhome-va-appeler-visiter:KolHome va vous appeler pour visiter le logement, puis le mettre en ligne.`,
  publie: $localize`:@@proprietaire.logement.clients-peuvent-reserver-pouvez:Les clients peuvent réserver. Vous pouvez changer le prix et bloquer des dates.`,
  suspendu: $localize`:@@proprietaire.logement.logement-plus-visible-contactez:Le logement n’est plus visible. Contactez KolHome pour le remettre en ligne.`,
  archive: $localize`:@@proprietaire.logement.ce-logement-plus-propose:Ce logement n’est plus proposé.`,
};

@Component({
  selector: 'app-logement-proprietaire',
  imports: [
    RouterLink,
    DollarsPipe,
    Bouton,
    Confirmer,
    DatesBloquees,
    FormulaireAnnonce,
    PhotosAnnonce,
    StatutAnnonceEtiquette,
  ],
  templateUrl: './logement.html',
  styleUrl: './logement.scss',
})
export class LogementProprietaire {
  readonly id = input.required<string>();
  private readonly api = inject(AnnoncesApi);
  private readonly http = inject(HttpClient);
  protected readonly ressource = this.api.ressourceUne(this.id);
  protected readonly explications = EXPLICATIONS;
  protected readonly messageApi = messageApi;
  protected readonly pourcentage = pourcentage;
  protected readonly action = new Action();
  protected readonly prix = linkedSignal(() =>
    this.ressource.hasValue() ? String(this.ressource.value().prixNuitCents / 100) : '',
  );
  /** Ce que le propriétaire reçoit sur une nuit, une fois la commission fixée. */
  protected readonly part = computed(() => {
    const a = this.ressource.hasValue() ? this.ressource.value() : undefined;
    return a?.commissionBps
      ? a.prixNuitCents - Math.round((a.prixNuitCents * a.commissionBps) / 10_000)
      : null;
  });

  constructor() {
    inject(Seo).prive($localize`:@@proprietaire.logement.mon-logement:Mon logement`);
  }

  protected actualiser(a: Annonce | undefined): void {
    if (a) {
      this.ressource.set(a);
    }
  }

  protected lirePrix(evenement: Event): void {
    this.prix.set((evenement.target as HTMLInputElement).value);
  }

  protected async enregistrer(saisie: SaisieAnnonce): Promise<void> {
    this.actualiser(
      await this.action.lancer(
        () => this.api.modifier(this.id(), saisie),
        $localize`:@@proprietaire.logement.enregistre:Enregistré.`,
      ),
    );
  }

  protected async changerPrix(): Promise<void> {
    const cents = Math.round(Number(this.prix().replace(',', '.')) * 100);
    this.actualiser(
      await this.action.lancer(
        () => this.api.changerPrix(this.id(), cents),
        $localize`:@@proprietaire.logement.nouveau-prix-enregistre:Nouveau prix enregistré.`,
      ),
    );
  }

  protected async envoyer(): Promise<void> {
    this.actualiser(
      await this.action.lancer(
        () => this.http.post<Annonce>(`/api/v1/proprietaire/logements/${this.id()}/envoi`, null),
        $localize`:@@proprietaire.logement.envoye-kolhome-nous-appelons:Envoyé à KolHome. Nous vous appelons pour la visite.`,
      ),
    );
  }
}
