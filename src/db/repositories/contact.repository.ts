import type { Knex } from 'knex';
import type { Logger } from 'pino';
import type { Contact, CreateContactInput, UpdateContactInput, ContactApplication } from '../../types/index.js';
import type { IdGeneratorFn } from '../../id/index.js';
import { BaseRepository } from './base.repository.js';

export class ContactRepository extends BaseRepository<Contact, CreateContactInput> {
  constructor(db: Knex, idGenerator: IdGeneratorFn, logger: Logger) {
    super(db, 'contacts', 'id', idGenerator, logger);
  }

  async create(input: CreateContactInput): Promise<Contact> {
    return this.insert(input);
  }

  async update(id: string | number, input: UpdateContactInput): Promise<Contact | null> {
    return this.patch(id, input);
  }

  async findByCompany(companyId: string | number): Promise<Contact[]> {
    return this.db('contacts').where({ company_id: companyId }).select<Contact[]>();
  }

  async findByAgency(agencyId: string | number): Promise<Contact[]> {
    return this.db('contacts').where({ agency_id: agencyId }).select<Contact[]>();
  }

  async linkToApplication(contactId: string | number, applicationId: string | number): Promise<void> {
    await this.db('contact_applications')
      .insert({ contact_id: contactId, application_id: applicationId })
      .onConflict(['contact_id', 'application_id'])
      .ignore();
  }

  async unlinkFromApplication(contactId: string | number, applicationId: string | number): Promise<void> {
    await this.db('contact_applications')
      .where({ contact_id: contactId, application_id: applicationId })
      .delete();
  }

  async findByApplication(applicationId: string | number): Promise<Contact[]> {
    return this.db('contacts')
      .join('contact_applications', 'contacts.id', 'contact_applications.contact_id')
      .where('contact_applications.application_id', applicationId)
      .select<Contact[]>('contacts.*');
  }

  async getApplicationLinks(contactId: string | number): Promise<ContactApplication[]> {
    return this.db('contact_applications').where({ contact_id: contactId }).select<ContactApplication[]>();
  }
}
