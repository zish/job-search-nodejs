import type { JobSourceRepository } from '../db/repositories/job-source.repository.js';
import type { Logger } from 'pino';
import type { JobSource, CreateJobSourceInput, UpdateJobSourceInput } from '../types/index.js';

export class JobSourceService {
  constructor(private readonly repo: JobSourceRepository, private readonly logger: Logger) {}

  async create(input: CreateJobSourceInput): Promise<JobSource> {
    const source = await this.repo.create(input);
    this.logger.info({ id: source.id }, 'job source created');
    return source;
  }

  async findById(id: string | number): Promise<JobSource | null> {
    return this.repo.findById(id);
  }

  async findAll(): Promise<JobSource[]> {
    return this.repo.findAll();
  }

  async update(id: string | number, input: UpdateJobSourceInput): Promise<JobSource | null> {
    return this.repo.update(id, input);
  }

  async delete(id: string | number): Promise<boolean> {
    return this.repo.delete(id);
  }
}
