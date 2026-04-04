import type { Knex } from 'knex';
import type { Logger } from 'pino';
import type { ActivityEntry, CreateActivityInput } from '../../types/index.js';
import type { IdGeneratorFn } from '../../id/index.js';
import { BaseRepository } from './base.repository.js';

export class ActivityRepository extends BaseRepository<ActivityEntry, CreateActivityInput> {
  constructor(db: Knex, idGenerator: IdGeneratorFn, logger: Logger) {
    super(db, 'activity_ledger', 'id', idGenerator, logger);
  }

  async log(input: CreateActivityInput & { entry_type?: 'system' | 'user' }): Promise<ActivityEntry> {
    return this.insert({ entry_type: 'user', ...input });
  }

  async logSystem(applicationId: string | number, event: string, details?: string): Promise<ActivityEntry> {
    return this.insert({
      application_id: applicationId,
      entry_type: 'system',
      event,
      details,
    });
  }

  async findByApplication(applicationId: string | number): Promise<ActivityEntry[]> {
    return this.db('activity_ledger')
      .where({ application_id: applicationId })
      .orderBy('created_at', 'asc')
      .select<ActivityEntry[]>();
  }

  // activity entries are immutable — no update method
  async update(): Promise<never> {
    throw new Error('Activity ledger entries are immutable');
  }
}
