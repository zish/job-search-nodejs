import type { Knex } from 'knex';
import type { Logger } from 'pino';
import type { EmploymentAgency, CreateAgencyInput, UpdateAgencyInput } from '../../types/index.js';
import type { IdGeneratorFn } from '../../id/index.js';
import { BaseRepository } from './base.repository.js';

export class AgencyRepository extends BaseRepository<EmploymentAgency, CreateAgencyInput> {
  constructor(db: Knex, idGenerator: IdGeneratorFn, logger: Logger) {
    super(db, 'employment_agencies', 'id', idGenerator, logger);
  }

  async create(input: CreateAgencyInput): Promise<EmploymentAgency> {
    return this.insert(input);
  }

  async update(id: string | number, input: UpdateAgencyInput): Promise<EmploymentAgency | null> {
    return this.patch(id, input);
  }

  async findByName(name: string): Promise<EmploymentAgency[]> {
    return this.db('employment_agencies').whereILike('name', `%${name}%`).select<EmploymentAgency[]>();
  }
}
