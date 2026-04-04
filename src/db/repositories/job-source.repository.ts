import type { Knex } from 'knex';
import type { Logger } from 'pino';
import type { JobSource, CreateJobSourceInput, UpdateJobSourceInput } from '../../types/index.js';
import type { IdGeneratorFn } from '../../id/index.js';
import { BaseRepository } from './base.repository.js';

export class JobSourceRepository extends BaseRepository<JobSource, CreateJobSourceInput> {
  constructor(db: Knex, idGenerator: IdGeneratorFn, logger: Logger) {
    super(db, 'job_sources', 'id', idGenerator, logger);
  }

  async create(input: CreateJobSourceInput): Promise<JobSource> {
    return this.insert(input);
  }

  async update(id: string | number, input: UpdateJobSourceInput): Promise<JobSource | null> {
    return this.patch(id, input);
  }
}
