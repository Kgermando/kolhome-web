import { Routes } from '@angular/router';
import { AnnoncesApi, RACINE_ESPACE } from '../core/gestion/annonces-api';
import { roleRequis } from '../core/compte/role.guard';
import { LienEspace } from '../espace/espace/espace';

/** Pages réservées à l'admin : l'équipe n'y a pas accès. */
const seulAdmin = [roleRequis('admin')];

const LIENS: LienEspace[] = [
  {
    chemin: '/admin',
    libelle: $localize`:@@admin.menu.accueil:Accueil`,
    icone: 'tableau',
    exact: true,
  },
  { chemin: '/admin/argent', libelle: $localize`:@@admin.menu.argent:Argent`, icone: 'argent' },
  {
    chemin: '/admin/reservations',
    libelle: $localize`:@@admin.menu.sejours:Séjours`,
    icone: 'calendrier',
  },
  {
    chemin: '/admin/logements',
    libelle: $localize`:@@admin.menu.logements:Logements`,
    icone: 'logement',
  },
  {
    chemin: '/admin/comptes',
    libelle: $localize`:@@admin.menu.comptes:Comptes`,
    icone: 'personnes',
    roles: ['admin'],
  },
  {
    chemin: '/admin/journal',
    libelle: $localize`:@@admin.menu.journal:Journal`,
    icone: 'journal',
    roles: ['admin'],
    large: true,
  },
  { chemin: '/admin/plus', libelle: $localize`:@@admin.menu.plus:Plus`, icone: 'menu' },
];

export const routesAdmin: Routes = [
  {
    path: '',
    loadComponent: () => import('../espace/espace/espace').then((m) => m.Espace),
    data: { titre: $localize`:@@admin.menu.equipe-kolhome:Équipe KolHome`, liens: LIENS },
    providers: [{ provide: RACINE_ESPACE, useValue: '/api/v1/admin' }, AnnoncesApi],
    children: [
      {
        path: '',
        loadComponent: () => import('./tableau/tableau').then((m) => m.TableauAdminPage),
      },
      {
        path: 'argent',
        loadComponent: () => import('./argent/argent').then((m) => m.Argent),
        children: [
          {
            path: 'paiements',
            loadComponent: () => import('./paiements/paiements').then((m) => m.Paiements),
          },
          {
            path: 'remboursements',
            loadComponent: () =>
              import('./remboursements/remboursements').then((m) => m.Remboursements),
          },
          {
            path: 'versements',
            canActivate: seulAdmin,
            loadComponent: () => import('./versements/versements').then((m) => m.Versements),
          },
          { path: '', pathMatch: 'full', redirectTo: 'paiements' },
        ],
      },
      {
        path: 'reservations',
        runGuardsAndResolvers: 'paramsOrQueryParamsChange',
        loadComponent: () => import('./reservations/reservations').then((m) => m.ReservationsAdmin),
      },
      {
        path: 'reservations/:id',
        loadComponent: () => import('./reservation/reservation').then((m) => m.ReservationAdmin),
      },
      {
        path: 'logements',
        loadComponent: () => import('./logements/logements').then((m) => m.LogementsAdmin),
      },
      {
        path: 'logements/nouveau',
        loadComponent: () =>
          import('./nouveau-logement/nouveau-logement').then((m) => m.NouveauLogementAdmin),
      },
      {
        path: 'logements/:id',
        loadComponent: () => import('./logement/logement').then((m) => m.LogementAdmin),
      },
      {
        path: 'comptes',
        canActivate: seulAdmin,
        loadComponent: () => import('./comptes/comptes').then((m) => m.Comptes),
      },
      {
        path: 'journal',
        canActivate: seulAdmin,
        loadComponent: () => import('./journal/journal').then((m) => m.JournalAdmin),
      },
      {
        path: 'taux',
        canActivate: seulAdmin,
        loadComponent: () => import('./taux/taux').then((m) => m.TauxAdmin),
      },
      {
        path: 'reglages',
        canActivate: seulAdmin,
        loadComponent: () => import('./reglages/reglages').then((m) => m.ReglagesAdmin),
      },
      { path: 'plus', loadComponent: () => import('./plus/plus').then((m) => m.Plus) },
      {
        path: 'compte',
        loadComponent: () =>
          import('../espace/mot-de-passe/mot-de-passe').then((m) => m.MotDePasse),
      },
    ],
  },
];
