/** Les totaux d'un mois, en ariary. */
export interface Bilan {
  ventes: number;
  depenses: number;
  benefice: number; // ventes - depenses, peut être négatif
}
