import { v4 as uuidv4 } from 'uuid';
import type { Knex } from 'knex';
import type { IdStrategy } from '../types/index.js';

export type IdGeneratorFn = (
  db: Knex,
  tableName: string,
  idColumn: string
) => Promise<string | number | undefined>;

export function createIdGenerator(strategy: IdStrategy): IdGeneratorFn {
  switch (strategy) {
    case 'db-native':
      return async () => undefined;

    case 'uuid':
      return async () => uuidv4();

    case 'sequential':
      return async (db, tableName, idColumn) => {
        const row = await db(tableName).max(`${idColumn} as maxId`).first<{ maxId: number | null }>();
        return (row?.maxId ?? 0) + 1;
      };
  }
}
