/** Date du téléphone au format AAAA-MM-JJ. */
export function aujourdhui(): string {
  const d = new Date();
  const mois = String(d.getMonth() + 1).padStart(2, '0');
  const jour = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mois}-${jour}`;
}

/** Avance ou recule de quelques mois : ('2026-12', 1) donne '2027-01'. */
export function decalerMois(mois: string, decalage: number): string {
  const [annee, numero] = mois.split('-').map(Number);
  const d = new Date(annee, numero - 1 + decalage, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

/** Nom du mois pour l'affichage : '2026-12' donne 'décembre 2026'. */
export function nomMois(mois: string): string {
  const [annee, numero] = mois.split('-').map(Number);
  return new Date(annee, numero - 1, 1).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
}
