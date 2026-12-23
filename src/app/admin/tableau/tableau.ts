import { httpResource } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DollarsPipe } from '../../core/gestion/dollars';
import { TableauAdmin } from '../../core/gestion/gestion';
import { messageApi } from '../../core/gestion/action';
import { injecterAdmin } from '../../core/compte/admin';
import { Seo } from '../../core/seo/seo';

interface Tache {
  nombre: number;
  libelle: string;
  lien: string;
  parametres?: Record<string, string>;
  /** Tâche réservée à l'admin. */
  admin?: boolean;
}

/** Accueil de l'équipe : ce qui attend une action, puis les chiffres du mois. */
@Component({
  selector: 'app-tableau-admin',
  imports: [DatePipe, RouterLink, DollarsPipe],
  templateUrl: './tableau.html',
  styleUrl: './tableau.scss',
})
export class TableauAdminPage {
  protected readonly tableau = httpResource<TableauAdmin>(() => '/api/v1/admin/tableau');
  protected readonly messageApi = messageApi;
  private readonly admin = injecterAdmin();
  protected readonly taches = computed<Tache[]>(() => {
    if (!this.tableau.hasValue()) {
      return [];
    }
    const t = this.tableau.value();
    return [
      {
        nombre: t.paiementsAVerifier,
        libelle: $localize`:@@admin.tableau.paiements-verifier:paiements à vérifier`,
        lien: '/admin/argent/paiements',
      },
      {
        nombre: t.annoncesAVerifier,
        libelle: $localize`:@@admin.tableau.logements-verifier:logements à vérifier`,
        lien: '/admin/logements',
        parametres: { statut: 'soumis' },
      },
      {
        nombre: t.remboursementsAFaire,
        libelle: $localize`:@@admin.tableau.remboursements-faire:remboursements à faire`,
        lien: '/admin/argent/remboursements',
      },
      {
        nombre: t.proprietairesAPayer,
        libelle: $localize`:@@admin.tableau.proprietaires-payer:propriétaires à payer`,
        lien: '/admin/argent/versements',
        admin: true,
      },
      {
        nombre: t.soldesEnRetard,
        libelle: $localize`:@@admin.tableau.soldes-en-retard:soldes en retard`,
        lien: '/admin/reservations',
        parametres: { statut: 'retard' },
      },
      {
        nombre: t.tauxSuspects,
        libelle: $localize`:@@admin.tableau.taux-valider:taux à valider`,
        lien: '/admin/taux',
        admin: true,
      },
    ].filter((x) => !x.admin || this.admin());
  });

  constructor() {
    inject(Seo).prive($localize`:@@admin.tableau.tableau-bord:Tableau de bord`);
  }
}
