# kolhome-web

Site KolHome : Angular avec rendu serveur (SSR), trois langues et PWA. L'API Go doit tourner (voir `../kolhome-api`).

| Commande | Effet |
| --- | --- |
| `npm start` | Développement en français : http://localhost:4300/fr/ |
| `npm run start:en`, `npm run start:sw` | Développement en anglais ou en swahili |
| `npm run build` puis `npm run ssr` | Les trois langues, comme en production : http://localhost:4000. Le build écrit aussi une version Brotli et gzip des fichiers ; le serveur les envoie compressés |
| `npm test` | Tests |
| `npm run i18n` | Met à jour `src/locale/messages.xlf` après un changement de texte |

`ng serve` ne sert qu'une langue. Pendant le développement, les adresses /en/ et /sw/ sont relayées vers le site compilé (`npm run build` puis `npm run ssr`, port 4000) : sans lui, le choix de langue affiche une erreur.

- Variables du serveur : aucune à définir, ni en local ni sur Railway. Les valeurs sont trouvées seules (`src/serveur/configuration.ts`) ; `API_URL` et `SITE_URL` restent possibles pour les remplacer.
- Nouveau texte : `npm run i18n`, puis `python3 outils/traductions.py [nouveaux.txt]`, avec une ligne `id|anglais|swahili` par texte.
- Trois espaces : client (`/fr/compte`, `src/app/client/`), propriétaire (`/fr/proprietaire`, `src/app/proprietaire/`), admin (`/fr/admin`, `src/app/admin/`). Éléments communs aux deux espaces de gestion : `src/app/espace/`.
- Pages privées : rendues dans le navigateur, avec `noindex`. Toutes les pages, y compris les espaces propriétaire et admin, existent en français, anglais et swahili.
- Le bouton Google n'apparaît que si l'API a un `GOOGLE_CLIENT_ID` (voir `../kolhome-api/README.md`).
- Traductions : `src/locale/messages.en.xlf` et `messages.sw.xlf`. Les textes marqués `needs-review-translation` sont des brouillons.
- Une langue relue s'ouvre aux moteurs de recherche avec `relue: true` dans `src/app/core/langue/langues.ts`.
- Application installable : bandeau « Installer » (Android) ou explication du geste (iPhone), message hors connexion et nouvelle version (`src/app/core/pwa/`, `src/app/ui/bandeau-appli/`). Hors connexion, les pages et logements déjà vus restent lisibles.
- Traductions des annonces : saisies par l'équipe sur la fiche du logement (espace admin). Sans traduction, le site anglais et swahili montre le texte français.

Mise en ligne : voir `../DEPLOIEMENT-RAILWAY.md`.
