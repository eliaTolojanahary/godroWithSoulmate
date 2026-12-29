export interface Vente {
  id: number;
  date: string; // AAAA-MM-JJ
  produit_id: number;
  lieu_id: number;
  qtt: number;
  prix_unitaire: number; // prix le jour de la vente
  total: number;
}

/** Vente avec les noms, pour l'affichage. */
export interface VenteDetail extends Vente {
  produit_nom: string;
  lieu_nom: string;
}

/** Une ligne du formulaire, prête à être enregistrée. */
export interface LigneVente {
  produitId: number;
  qtt: number;
}
