import './serveur/charger-env';
import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';
import { compresserPage } from './serveur/compresser-html';
import { hotesAutorises } from './serveur/configuration';
import { versionsCompressees } from './serveur/compresses';
import { fichiersStatiques } from './serveur/fichiers';
import { journal } from './serveur/journal';
import { accueilAvecBarre, racine, versLangueParDefaut } from './serveur/langue';
import { relaisApi } from './serveur/relais-api';
import { robots } from './serveur/robots';

const app = express();
app.disable('x-powered-by');
const angularApp = new AngularNodeAppEngine({ allowedHosts: hotesAutorises() });
// Faux sous « ng serve », qui ne sert qu'une langue et gère lui-même le préfixe /fr/.
const serveurReel = isMainModule(import.meta.url) || Boolean(process.env['pm_id']);

if (serveurReel) {
  app.use(journal);
}
app.get('/robots.txt', robots);
// Sous « ng serve », proxy.conf.json fait ce relais.
if (serveurReel) {
  app.use(['/api', '/medias', '/sitemap.xml'], relaisApi);
}
const dossierNavigateur = join(import.meta.dirname, '../browser');
app.use(versionsCompressees(dossierNavigateur));
app.use(fichiersStatiques(dossierNavigateur));
if (serveurReel) {
  app.get('/', racine);
  app.use(accueilAvecBarre);
}

app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((reponse) =>
      reponse
        ? writeResponseToNodeResponse(compresserPage(reponse, req.headers['accept-encoding']), res)
        : next(),
    )
    .catch(next);
});
if (serveurReel) {
  app.use(versLangueParDefaut);
}

if (serveurReel) {
  const port = process.env['PORT'] ?? 4000;
  app.listen(port, (erreur) => {
    if (erreur) {
      throw erreur;
    }
    console.log(`Site KolHome : http://localhost:${port}`);
  });
}

/** Utilisé par Angular CLI (serveur de développement et build). */
export const reqHandler = createNodeRequestHandler(app);
