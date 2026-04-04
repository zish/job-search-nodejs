import type { ContactRepository } from '../db/repositories/contact.repository.js';
import type { Logger } from 'pino';
import type { Contact, CreateContactInput, UpdateContactInput } from '../types/index.js';
import { toVCard } from '../vcard/index.js';

export class ContactService {
  constructor(private readonly repo: ContactRepository, private readonly logger: Logger) {}

  async create(input: CreateContactInput): Promise<Contact> {
    const contact = await this.repo.create(input);
    this.logger.info({ id: contact.id }, 'contact created');
    return contact;
  }

  async findById(id: string | number): Promise<Contact | null> {
    return this.repo.findById(id);
  }

  async findAll(): Promise<Contact[]> {
    return this.repo.findAll();
  }

  async findByCompany(companyId: string | number): Promise<Contact[]> {
    return this.repo.findByCompany(companyId);
  }

  async findByAgency(agencyId: string | number): Promise<Contact[]> {
    return this.repo.findByAgency(agencyId);
  }

  async update(id: string | number, input: UpdateContactInput): Promise<Contact | null> {
    return this.repo.update(id, input);
  }

  async delete(id: string | number): Promise<boolean> {
    return this.repo.delete(id);
  }

  async toVCard(id: string | number): Promise<string | null> {
    const contact = await this.repo.findById(id);
    if (!contact) return null;
    return toVCard(contact);
  }
}
