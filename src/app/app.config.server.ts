import { HttpBackend } from '@angular/common/http';
import { ApplicationConfig, mergeApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { adresseSite } from '../serveur/configuration';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';
import { BackendServeur } from './core/api/backend-serveur';
import { ORIGINE_SITE } from './core/seo/origine-site';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    { provide: HttpBackend, useClass: BackendServeur },
    { provide: ORIGINE_SITE, useFactory: () => adresseSite() },
  ],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
