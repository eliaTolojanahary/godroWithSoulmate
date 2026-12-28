import { getDb, sauvegarder } from './database';
import { getProduitById } from './produit';

import type { VenteDetail } from '@/models/Vente';
import { aujourdhui } from '@/utils/date';

export function calculerVente(qtt: number, prixUnitaire: number): number {
  return qtt * prixUnitaire;
}

/** Enregistre une vente à la date du jour, avec le prix actuel du produit. */
export async function insertVente(produitId: number, lieuId: number, qtt: number): Promise<void> {
  if (!Number.isInteger(qtt) || qtt <= 0) throw new Error('Quantité invalide');

  const produit = await getProduitById(produitId);
  if (!produit) throw new Error('Produit introuvable');

  const prix = produit.prix_unitaire;
  await getDb().run(
    `INSERT INTO vente (date, produit_id, lieu_id, qtt, prix_unitaire, total)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [aujourdhui(), produitId, lieuId, qtt, prix, calculerVente(qtt, prix)],
  );
  await sauvegarder();
}

export async function getVentesDuJour(): Promise<VenteDetail[]> {
  const res = await getDb().query(
    `SELECT v.*, p.nom AS produit_nom, l.nom AS lieu_nom
     FROM vente v
     JOIN produit p ON p.id = v.produit_id
     JOIN lieu l ON l.id = v.lieu_id
     WHERE v.date = ?
     ORDER BY v.id DESC`,
    [aujourdhui()],
  );
  return (res.values ?? []) as VenteDetail[];
}
