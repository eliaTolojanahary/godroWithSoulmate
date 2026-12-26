import { getDb } from './database';

import type { Produit } from '@/models/Produit';

export async function getAllProduits(): Promise<Produit[]> {
  const res = await getDb().query('SELECT * FROM produit ORDER BY nom');
  return (res.values ?? []) as Produit[];
}

/** Renvoie undefined si le produit n'existe pas. */
export async function getProduitById(id: number): Promise<Produit | undefined> {
  const res = await getDb().query('SELECT * FROM produit WHERE id = ?', [id]);
  return res.values?.[0] as Produit | undefined;
}
