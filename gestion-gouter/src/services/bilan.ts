import { getDb } from './database';

import type { Bilan } from '@/models/Bilan';

/** Total des ventes, total des dépenses et bénéfice d'un mois (AAAA-MM). */
export async function getBenefice(mois: string): Promise<Bilan> {
  const res = await getDb().query(
    `SELECT
       (SELECT IFNULL(SUM(total), 0)   FROM vente   WHERE substr(date, 1, 7) = ?) AS ventes,
       (SELECT IFNULL(SUM(montant), 0) FROM depense WHERE substr(date, 1, 7) = ?) AS depenses`,
    [mois, mois],
  );
  const { ventes, depenses } = res.values![0];
  return { ventes, depenses, benefice: ventes - depenses };
}
