import { getDb, sauvegarder } from './database';

import type { Depense } from '@/models/Depense';

/** Enregistre une dépense. La date est au format AAAA-MM-JJ. */
export async function insertDepense(date: string, libelle: string, montant: number): Promise<void> {
  const libellePropre = libelle.trim();

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('Date invalide');
  if (libellePropre === '') throw new Error('Libellé vide');
  if (!Number.isInteger(montant) || montant <= 0) throw new Error('Montant invalide');

  await getDb().run('INSERT INTO depense (date, libelle, montant) VALUES (?, ?, ?)', [date, libellePropre, montant]);
  await sauvegarder();
}

/** Dépenses d'un mois (AAAA-MM), la plus récente en premier. */
export async function getDepensesDuMois(mois: string): Promise<Depense[]> {
  const res = await getDb().query(
    `SELECT * FROM depense
     WHERE substr(date, 1, 7) = ?
     ORDER BY date DESC, id DESC`,
    [mois],
  );
  return (res.values ?? []) as Depense[];
}
