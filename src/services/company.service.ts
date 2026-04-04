import type { CompanyRepository } from '../db/repositories/company.repository.js';
import type { Logger } from 'pino';
import type { Company, CreateCompanyInput, UpdateCompanyInput } from '../types/index.js';

export class CompanyService {
  constructor(private readonly repo: CompanyRepository, private readonly logger: Logger) {}

  async create(input: CreateCompanyInput): Promise<Company> {
    const company = await this.repo.create(input);
    this.logger.info({ id: company.id }, 'company created');
    return company;
  }

  async findById(id: string | number): Promise<Company | null> {
    return this.repo.findById(id);
  }

  async findAll(): Promise<Company[]> {
    return this.repo.findAll();
  }

  async search(name: string): Promise<Company[]> {
    return this.repo.findByName(name);
  }

  async update(id: string | number, input: UpdateCompanyInput): Promise<Company | null> {
    return this.repo.update(id, input);
  }

  async delete(id: string | number): Promise<boolean> {
    return this.repo.delete(id);
  }
}
