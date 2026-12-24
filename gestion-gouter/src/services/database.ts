import { Capacitor } from '@capacitor/core';
import {
  CapacitorSQLite,
  SQLiteConnection,
  type SQLiteDBConnection,
} from '@capacitor-community/sqlite';

const NOM_BASE = 'gouter';
const sqlite = new SQLiteConnection(CapacitorSQLite);
const estWeb = Capacitor.getPlatform() === 'web';

let db: SQLiteDBConnection | null = null;

const TABLES = `
CREATE TABLE IF NOT EXISTS produit (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  nom           TEXT NOT NULL,
  prix_unitaire INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS lieu (
  id  INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS vente (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  date          TEXT NOT NULL,
  produit_id    INTEGER NOT NULL REFERENCES produit(id),
  lieu_id       INTEGER NOT NULL REFERENCES lieu(id),
  qtt           INTEGER NOT NULL,
  prix_unitaire INTEGER NOT NULL,
  total         INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS depense (
  id      INTEGER PRIMARY KEY AUTOINCREMENT,
  date    TEXT NOT NULL,
  libelle TEXT NOT NULL,
  montant INTEGER NOT NULL
);

INSERT OR IGNORE INTO produit (id, nom, prix_unitaire) VALUES
  (1, 'Godrogodro', 500),
  (2, 'Mofo mangahazo', 500);

INSERT OR IGNORE INTO lieu (id, nom) VALUES (1, 'Lieu 1');
`;

/** Ouvre la base et crée les tables. À appeler une fois au démarrage. */
export async function ouvrirBase(): Promise<void> {
  if (db) return;

  if (estWeb) {
    // Dans le navigateur : <jeep-sqlite> doit être dans la page.
    const jeep = document.createElement('jeep-sqlite');
    document.body.appendChild(jeep);
    await customElements.whenDefined('jeep-sqlite');
    await sqlite.initWebStore();
  }

  await sqlite.checkConnectionsConsistency();
  const existe = (await sqlite.isConnection(NOM_BASE, false)).result;
  db = existe
    ? await sqlite.retrieveConnection(NOM_BASE, false)
    : await sqlite.createConnection(NOM_BASE, false, 'no-encryption', 1, false);

  await db.open();
  await db.execute(TABLES);
  await sauvegarder();
}

/** Renvoie la connexion ouverte (ouvrirBase() doit avoir été appelée). */
export function getDb(): SQLiteDBConnection {
  if (!db) throw new Error('Base non ouverte : appeler ouvrirBase() avant.');
  return db;
}

/**
 * Dans le navigateur, enregistre la base (IndexedDB) pour la garder
 * après un rechargement. Sur le téléphone, ne fait rien.
 * À appeler après chaque INSERT / UPDATE / DELETE.
 */
export async function sauvegarder(): Promise<void> {
  if (estWeb) await sqlite.saveToStore(NOM_BASE);
}
