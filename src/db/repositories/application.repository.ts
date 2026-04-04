import type { Knex } from 'knex';
import type { Logger } from 'pino';
import type { JobApplication, CreateApplicationInput, UpdateApplicationInput, ApplicationStatus } from '../../types/index.js';
import type { IdGeneratorFn } from '../../id/index.js';
import { BaseRepository } from './base.repository.js';

export class ApplicationRepository extends BaseRepository<JobApplication, CreateApplicationInput> {
  constructor(db: Knex, idGenerator: IdGeneratorFn, logger: Logger) {
    super(db, 'job_applications', 'application_id', idGenerator, logger);
  }

  async create(input: CreateApplicationInput): Promise<JobApplication> {
    return this.insert({ status: 'draft', ...input });
  }

  async update(id: string | number, input: UpdateApplicationInput): Promise<JobApplication | null> {
    return this.patch(id, input);
  }

  async updateStatus(id: string | number, status: ApplicationStatus): Promise<JobApplication | null> {
    return this.patch(id, { status });
  }

  async findByCompany(companyId: string | number): Promise<JobApplication[]> {
    return this.db('job_applications').where({ company_id: companyId }).select<JobApplication[]>();
  }

  async findByAgency(agencyId: string | number): Promise<JobApplication[]> {
    return this.db('job_applications').where({ agency_id: agencyId }).select<JobApplication[]>();
  }

  async findByStatus(status: ApplicationStatus): Promise<JobApplication[]> {
    return this.db('job_applications').where({ status }).select<JobApplication[]>();
  }
}
