import { DatePipe } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { messageApi } from '../../core/gestion/action';
import { DETAILS_JOURNAL, libelleAction } from '../../core/gestion/actions-journal';
import { EntreeJournal, ListeJournal } from '../../core/gestion/gestion';
import { FORMAT_DATE_HEURE, ROLES } from '../../core/gestion/libelles';
import { Seo } from '../../core/seo/seo';
import { Pagination } from '../../ui/pagination/pagination';

const FILTRES = [
  { valeur: '', libelle: $localize`:@@admin.journal.tout:Tout` },
  { valeur: 'connexions', libelle: $localize`:@@admin.journal.connexions:Connexions` },
  { valeur: 'actions', libelle: $localize`:@@admin.journal.actions:Actions` },
];

/** Pages de l'espace équipe vers lesquelles mène l'objet d'une action. */
const PAGES_CIBLES: [RegExp, (id: string) => string][] = [
  [/ \/(admin|proprietaire)\/logements\//, (id) => `/admin/logements/${id}`],
  [/ \/(admin\/)?reservations\//, (id) => `/admin/reservations/${id}`],
];

/** Journal : connexions et actions de chaque compte, la plus récente d'abord. */
@Component({
  selector: 'app-journal-admin',
  imports: [DatePipe, RouterLink, Pagination],
  templateUrl: './journal.html',
  styleUrl: './journal.scss',
})
export class JournalAdmin {
  /** Paramètres de l'adresse : ?compte= (et son nom, pour le titre), ?type=, ?page=. */
  readonly compte = input<string>();
  readonly nom = input<string>();
  readonly type = input<string>();
  readonly page = input<string>();

  protected readonly filtres = FILTRES;
  protected readonly roles = ROLES;
  protected readonly formatDate = FORMAT_DATE_HEURE;
  protected readonly messageApi = messageApi;
  protected readonly libelleAction = libelleAction;
  protected readonly numero = computed(() => Math.max(1, Math.trunc(Number(this.page())) || 1));
  protected readonly liste = httpResource<ListeJournal>(() => ({
    url: '/api/v1/admin/journal',
    params: { compte: this.compte() ?? '', type: this.type() ?? '', page: this.numero() },
  }));

  constructor() {
    inject(Seo).prive($localize`:@@admin.journal.titre:Journal`);
  }

  protected refuse(e: EntreeJournal): boolean {
    return e.statut >= 400;
  }

  /** Précision lisible : nouveau rôle, compte réactivé ou désactivé. */
  protected detail(e: EntreeJournal): string {
    return DETAILS_JOURNAL[e.detail] ?? this.roles[e.detail] ?? e.detail;
  }

  /** Lien vers l'objet de l'action quand il a une page ; un compte ouvre sa propre activité. */
  protected lienCible(e: EntreeJournal): { chemin: string; params?: Record<string, string> } | null {
    if (!e.cible) {
      return null;
    }
    if (e.action.includes(' /admin/utilisateurs')) {
      return { chemin: '/admin/journal', params: { compte: e.cible } };
    }
    const page = PAGES_CIBLES.find(([motif]) => motif.test(e.action));
    return page ? { chemin: page[1](e.cible) } : null;
  }
}
