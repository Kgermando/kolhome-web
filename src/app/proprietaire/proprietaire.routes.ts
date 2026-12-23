import { Routes } from '@angular/router';
import { AnnoncesApi, RACINE_ESPACE } from '../core/gestion/annonces-api';
import { LienEspace } from '../espace/espace/espace';

const LIENS: LienEspace[] = [
  {
    chemin: '/proprietaire',
    libelle: $localize`:@@proprietaire.menu.accueil:Accueil`,
    icone: 'tableau',
    exact: true,
  },
  {
    chemin: '/proprietaire/logements',
    libelle: $localize`:@@proprietaire.menu.logements:Logements`,
    icone: 'logement',
  },
  {
    chemin: '/proprietaire/sejours',
    libelle: $localize`:@@proprietaire.menu.sejours:Séjours`,
    icone: 'calendrier',
  },
  {
    chemin: '/proprietaire/versements',
    libelle: $localize`:@@proprietaire.menu.argent:Argent`,
    icone: 'argent',
  },
  {
    chemin: '/proprietaire/compte',
    libelle: $localize`:@@proprietaire.menu.compte:Compte`,
    icone: 'compte',
  },
];

export const routesProprietaire: Routes = [
  {
    path: '',
    loadComponent: () => import('../espace/espace/espace').then((m) => m.Espace),
    data: {
      titre: $localize`:@@proprietaire.menu.espace-proprietaire:Espace propriétaire`,
      liens: LIENS,
    },
    providers: [{ provide: RACINE_ESPACE, useValue: '/api/v1/proprietaire' }, AnnoncesApi],
    children: [
      {
        path: '',
        loadComponent: () => import('./tableau/tableau').then((m) => m.TableauProprietairePage),
      },
      {
        path: 'logements',
        loadComponent: () => import('./logements/logements').then((m) => m.LogementsProprietaire),
      },
      {
        path: 'logements/nouveau',
        loadComponent: () => import('./nouveau/nouveau').then((m) => m.NouveauLogement),
      },
      {
        path: 'logements/:id',
        loadComponent: () => import('./logement/logement').then((m) => m.LogementProprietaire),
      },
      { path: 'sejours', loadComponent: () => import('./sejours/sejours').then((m) => m.Sejours) },
      {
        path: 'versements',
        loadComponent: () =>
          import('./versements/versements').then((m) => m.VersementsProprietaire),
      },
      {
        path: 'compte',
        loadComponent: () =>
          import('../espace/mot-de-passe/mot-de-passe').then((m) => m.MotDePasse),
      },
    ],
  },
];
