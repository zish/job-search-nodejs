import type { Knex } from 'knex';
import type { Logger } from 'pino';
import type { Company, CreateCompanyInput, UpdateCompanyInput } from '../../types/index.js';
import type { IdGeneratorFn } from '../../id/index.js';
import { BaseRepository } from './base.repository.js';

export class CompanyRepository extends BaseRepository<Company, CreateCompanyInput> {
  constructor(db: Knex, idGenerator: IdGeneratorFn, logger: Logger) {
    super(db, 'companies', 'id', idGenerator, logger);
  }

  async create(input: CreateCompanyInput): Promise<Company> {
    return this.insert(input);
  }

  async update(id: string | number, input: UpdateCompanyInput): Promise<Company | null> {
    return this.patch(id, input);
  }

  async findByName(name: string): Promise<Company[]> {
    return this.db('companies').whereILike('name', `%${name}%`).select<Company[]>();
  }
}
