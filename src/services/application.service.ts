import type { ApplicationRepository } from '../db/repositories/application.repository.js';
import type { ActivityRepository } from '../db/repositories/activity.repository.js';
import type { ContactRepository } from '../db/repositories/contact.repository.js';
import type { Logger } from 'pino';
import type {
  JobApplication,
  CreateApplicationInput,
  UpdateApplicationInput,
  ApplicationStatus,
  ActivityEntry,
  Contact,
} from '../types/index.js';

export class ApplicationService {
  constructor(
    private readonly applications: ApplicationRepository,
    private readonly activity: ActivityRepository,
    private readonly contacts: ContactRepository,
    private readonly logger: Logger
  ) {}

  async create(input: CreateApplicationInput): Promise<JobApplication> {
    const app = await this.applications.create(input);
    await this.activity.logSystem(app.application_id, 'application_created', `Application created with status '${app.status}'`);
    this.logger.info({ application_id: app.application_id }, 'application created');
    return app;
  }

  async findById(id: string | number): Promise<JobApplication | null> {
    return this.applications.findById(id);
  }

  async findAll(): Promise<JobApplication[]> {
    return this.applications.findAll();
  }

  async findByStatus(status: ApplicationStatus): Promise<JobApplication[]> {
    return this.applications.findByStatus(status);
  }

  async update(id: string | number, input: UpdateApplicationInput): Promise<JobApplication | null> {
    const existing = await this.applications.findById(id);
    if (!existing) return null;

    const app = await this.applications.update(id, input);
    if (!app) return null;

    if (input.status && input.status !== existing.status) {
      await this.activity.logSystem(id, 'status_changed', `Status changed from '${existing.status}' to '${input.status}'`);
    }

    return app;
  }

  async updateStatus(id: string | number, status: ApplicationStatus): Promise<JobApplication | null> {
    return this.update(id, { status });
  }

  async delete(id: string | number): Promise<boolean> {
    return this.applications.delete(id);
  }

  async getActivity(id: string | number): Promise<ActivityEntry[]> {
    return this.activity.findByApplication(id);
  }

  async logNote(id: string | number, event: string, details?: string): Promise<ActivityEntry> {
    return this.activity.log({ application_id: id, event, details, entry_type: 'user' });
  }

  async linkContact(applicationId: string | number, contactId: string | number): Promise<void> {
    await this.contacts.linkToApplication(contactId, applicationId);
    await this.activity.logSystem(applicationId, 'contact_linked', `Contact ${contactId} linked`);
  }

  async unlinkContact(applicationId: string | number, contactId: string | number): Promise<void> {
    await this.contacts.unlinkFromApplication(contactId, applicationId);
    await this.activity.logSystem(applicationId, 'contact_unlinked', `Contact ${contactId} unlinked`);
  }

  async getContacts(applicationId: string | number): Promise<Contact[]> {
    return this.contacts.findByApplication(applicationId);
  }
}
