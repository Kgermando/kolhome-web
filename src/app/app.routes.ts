import { Routes } from '@angular/router';
import { connecte } from './core/compte/connecte.guard';
import { roleRequis, versEspace } from './core/compte/role.guard';
import { resoudreQuartiers, resoudreVedettes } from './public/accueil/accueil.resolver';
import { resoudreFiche } from './public/fiche/fiche.resolver';
import { resoudreLogements } from './public/logements/logements.resolver';
import { resoudreQuartier } from './public/quartier/quartier.resolver';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    resolve: { quartiers: resoudreQuartiers, vedettes: resoudreVedettes },
    loadComponent: () => import('./public/accueil/accueil').then((m) => m.Accueil),
  },
  {
    path: 'logements',
    resolve: { resultat: resoudreLogements },
    runGuardsAndResolvers: 'pathParamsOrQueryParamsChange',
    loadComponent: () => import('./public/logements/logements').then((m) => m.Logements),
  },
  {
    path: 'kolwezi/:quartier',
    resolve: { resultat: resoudreQuartier },
    runGuardsAndResolvers: 'pathParamsOrQueryParamsChange',
    loadComponent: () => import('./public/quartier/quartier').then((m) => m.PageQuartier),
  },
  {
    path: 'logement/:slug',
    resolve: { resultat: resoudreFiche },
    loadComponent: () => import('./public/fiche/fiche').then((m) => m.Fiche),
  },
  {
    path: 'contact',
    loadComponent: () => import('./public/contact/contact').then((m) => m.Contact),
  },
  {
    path: 'connexion',
    loadComponent: () => import('./client/connexion/connexion').then((m) => m.Connexion),
  },
  {
    path: 'inscription',
    loadComponent: () => import('./client/inscription/inscription').then((m) => m.Inscription),
  },
  {
    path: 'reserver/:slug',
    resolve: { resultat: resoudreFiche },
    loadComponent: () => import('./client/reserver/reserver').then((m) => m.Reserver),
  },
  {
    path: 'compte',
    canActivate: [connecte],
    children: [
      {
        path: 'reservations',
        loadComponent: () =>
          import('./client/reservations/reservations').then((m) => m.Reservations),
      },
      {
        path: 'reservations/:id',
        loadComponent: () =>
          import('./client/reservation/reservation').then((m) => m.PageReservation),
      },
      { path: '', pathMatch: 'full', canActivate: [versEspace], children: [] },
    ],
  },
  {
    path: 'admin',
    canActivate: [roleRequis('admin', 'equipe')],
    loadChildren: () => import('./admin/admin.routes').then((m) => m.routesAdmin),
  },
  {
    path: 'proprietaire',
    canActivate: [roleRequis('proprietaire')],
    loadChildren: () =>
      import('./proprietaire/proprietaire.routes').then((m) => m.routesProprietaire),
  },
  {
    path: '**',
    data: { etat: 'introuvable' },
    loadComponent: () => import('./public/etat-page/etat-page').then((m) => m.EtatPage),
  },
];
