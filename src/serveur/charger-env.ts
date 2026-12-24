import { existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Charge le fichier .env du dossier de lancement, s'il existe (lecture native de Node, sans bibliothèque).
 * Les variables déjà définies (celles de Railway, par exemple) restent prioritaires.
 * Importé en premier par server.ts : les valeurs sont prêtes avant toute lecture.
 */
const fichier = join(process.cwd(), '.env');
if (existsSync(fichier)) {
  process.loadEnvFile(fichier);
}
