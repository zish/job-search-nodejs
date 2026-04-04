import type { AgencyRepository } from '../db/repositories/agency.repository.js';
import type { Logger } from 'pino';
import type { EmploymentAgency, CreateAgencyInput, UpdateAgencyInput } from '../types/index.js';

export class AgencyService {
  constructor(private readonly repo: AgencyRepository, private readonly logger: Logger) {}

  async create(input: CreateAgencyInput): Promise<EmploymentAgency> {
    const agency = await this.repo.create(input);
    this.logger.info({ id: agency.id }, 'agency created');
    return agency;
  }

  async findById(id: string | number): Promise<EmploymentAgency | null> {
    return this.repo.findById(id);
  }

  async findAll(): Promise<EmploymentAgency[]> {
    return this.repo.findAll();
  }

  async search(name: string): Promise<EmploymentAgency[]> {
    return this.repo.findByName(name);
  }

  async update(id: string | number, input: UpdateAgencyInput): Promise<EmploymentAgency | null> {
    return this.repo.update(id, input);
  }

  async delete(id: string | number): Promise<boolean> {
    return this.repo.delete(id);
  }
}
