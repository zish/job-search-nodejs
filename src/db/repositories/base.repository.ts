import type { Knex } from 'knex';
import type { Logger } from 'pino';
import type { IdGeneratorFn } from '../../id/index.js';

export abstract class BaseRepository<T extends Record<string, unknown>, CreateInput extends Record<string, unknown>> {
  constructor(
    protected readonly db: Knex,
    protected readonly tableName: string,
    protected readonly idColumn: string,
    protected readonly idGenerator: IdGeneratorFn,
    protected readonly logger: Logger
  ) {}

  async findById(id: string | number): Promise<T | null> {
    const row = await this.db(this.tableName).where({ [this.idColumn]: id }).first<T>();
    return row ?? null;
  }

  async findAll(filters?: Partial<T>): Promise<T[]> {
    const query = this.db(this.tableName);
    if (filters) query.where(filters as Record<string, unknown>);
    return query.select<T[]>();
  }

  protected async insert(input: CreateInput & Record<string, unknown>): Promise<T> {
    const id = await this.idGenerator(this.db, this.tableName, this.idColumn);
    const now = new Date().toISOString();
    const data: Record<string, unknown> = {
      ...(id !== undefined ? { [this.idColumn]: id } : {}),
      ...input,
      created_at: now,
      updated_at: now,
    };

    const result = await this.db(this.tableName).insert(data);
    const insertedId = id ?? result[0];
    this.logger.debug({ table: this.tableName, id: insertedId }, 'row inserted');
    const row = await this.findById(insertedId as string | number);
    if (!row) throw new Error(`Failed to retrieve inserted row from ${this.tableName}`);
    return row;
  }

  protected async patch(id: string | number, input: Partial<CreateInput>): Promise<T | null> {
    const now = new Date().toISOString();
    await this.db(this.tableName).where({ [this.idColumn]: id }).update({ ...input, updated_at: now });
    this.logger.debug({ table: this.tableName, id }, 'row updated');
    return this.findById(id);
  }

  async delete(id: string | number): Promise<boolean> {
    const count = await this.db(this.tableName).where({ [this.idColumn]: id }).delete();
    this.logger.debug({ table: this.tableName, id }, 'row deleted');
    return count > 0;
  }
}
