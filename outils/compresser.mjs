// Après « ng build » : écrit une version Brotli (.br) et gzip (.gz) des fichiers texte du site.
// Le serveur les envoie aux navigateurs qui les acceptent (src/serveur/compresses.ts).
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { brotliCompressSync, constants, gzipSync } from 'node:zlib';

const DOSSIER = process.argv[2] ?? 'dist/kolhome-web/browser';
const TEXTE = /\.(js|mjs|css|svg|json|webmanifest|html|txt|xml)$/;
let avant = 0;
let apres = 0;

function parcourir(dossier) {
  for (const nom of readdirSync(dossier)) {
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) {
      parcourir(chemin);
    } else if (TEXTE.test(nom) && statSync(chemin).size > 1024) {
      const contenu = readFileSync(chemin);
      const br = brotliCompressSync(contenu, { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } });
      writeFileSync(chemin + '.br', br);
      writeFileSync(chemin + '.gz', gzipSync(contenu, { level: 9 }));
      avant += contenu.length;
      apres += br.length;
    }
  }
}

parcourir(DOSSIER);
console.log(`Compression : ${Math.round(avant / 1024)} ko → ${Math.round(apres / 1024)} ko (Brotli)`);
