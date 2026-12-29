import { getDb, sauvegarder } from './database';
import { getProduitById } from './produit';

import type { LigneVente, VenteDetail } from '@/models/Vente';
import { aujourdhui } from '@/utils/date';

export function calculerVente(qtt: number, prixUnitaire: number): number {
  return qtt * prixUnitaire;
}

/**
 * Enregistre une vente par ligne, à la date du jour, avec le prix actuel des produits.
 * Tout ou rien : si une ligne échoue, aucune n'est enregistrée.
 */
export async function insertVentes(lieuId: number, lignes: LigneVente[]): Promise<void> {
  if (lignes.length === 0) throw new Error('Aucune ligne');

  const date = aujourdhui();
  const requetes = [];

  for (const { produitId, qtt } of lignes) {
    if (!Number.isInteger(qtt) || qtt <= 0) throw new Error('Quantité invalide');

    const produit = await getProduitById(produitId);
    if (!produit) throw new Error('Produit introuvable');

    const prix = produit.prix_unitaire;
    requetes.push({
      statement: `INSERT INTO vente (date, produit_id, lieu_id, qtt, prix_unitaire, total)
                  VALUES (?, ?, ?, ?, ?, ?)`,
      values: [date, produitId, lieuId, qtt, prix, calculerVente(qtt, prix)],
    });
  }

  await getDb().executeSet(requetes, true); // true = tout ou rien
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
