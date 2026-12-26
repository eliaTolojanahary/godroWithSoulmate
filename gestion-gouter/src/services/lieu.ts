import { getDb } from './database';

import type { Lieu } from '@/models/Lieu';

export async function getAllLieux(): Promise<Lieu[]> {
  const res = await getDb().query('SELECT * FROM lieu ORDER BY nom');
  return (res.values ?? []) as Lieu[];
}
