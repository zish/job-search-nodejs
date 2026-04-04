import knex from 'knex';
import type { Knex } from 'knex';
import pino from 'pino';
import type { Logger } from 'pino';
import type { JobTrackerConfig, IdStrategy } from './types/index.js';
import { resolveIdStrategy } from './config/index.js';
import { createIdGenerator } from './id/index.js';
import { createSchema } from './db/schema.js';
import { CompanyRepository } from './db/repositories/company.repository.js';
import { AgencyRepository } from './db/repositories/agency.repository.js';
import { JobSourceRepository } from './db/repositories/job-source.repository.js';
import { ApplicationRepository } from './db/repositories/application.repository.js';
import { ActivityRepository } from './db/repositories/activity.repository.js';
import { ContactRepository } from './db/repositories/contact.repository.js';
import { NoteRepository } from './db/repositories/note.repository.js';
import { CompanyService } from './services/company.service.js';
import { AgencyService } from './services/agency.service.js';
import { JobSourceService } from './services/job-source.service.js';
import { ApplicationService } from './services/application.service.js';
import { ContactService } from './services/contact.service.js';
import { NoteService } from './services/note.service.js';

export * from './types/index.js';
export { toVCard } from './vcard/index.js';

export class JobTracker {
  readonly db: Knex;
  readonly logger: Logger;
  readonly idStrategy: IdStrategy;

  readonly companies: CompanyService;
  readonly agencies: AgencyService;
  readonly jobSources: JobSourceService;
  readonly applications: ApplicationService;
  readonly contacts: ContactService;
  readonly notes: NoteService;

  constructor(config: JobTrackerConfig) {
    this.logger = config.logger ?? pino({ name: 'job-tracker' });
    this.idStrategy = resolveIdStrategy(config.idStrategy);
    this.db = knex(config.knex);

    const idGen = createIdGenerator(this.idStrategy);

    // repositories
    const companyRepo = new CompanyRepository(this.db, idGen, this.logger);
    const agencyRepo = new AgencyRepository(this.db, idGen, this.logger);
    const jobSourceRepo = new JobSourceRepository(this.db, idGen, this.logger);
    const applicationRepo = new ApplicationRepository(this.db, idGen, this.logger);
    const activityRepo = new ActivityRepository(this.db, idGen, this.logger);
    const contactRepo = new ContactRepository(this.db, idGen, this.logger);
    const noteRepo = new NoteRepository(this.db, idGen, this.logger);

    // services
    this.companies = new CompanyService(companyRepo, this.logger);
    this.agencies = new AgencyService(agencyRepo, this.logger);
    this.jobSources = new JobSourceService(jobSourceRepo, this.logger);
    this.applications = new ApplicationService(applicationRepo, activityRepo, contactRepo, this.logger);
    this.contacts = new ContactService(contactRepo, this.logger);
    this.notes = new NoteService(noteRepo, this.logger);
  }

  async initialize(): Promise<void> {
    this.logger.info({ idStrategy: this.idStrategy }, 'initializing job tracker schema');
    await createSchema(this.db, this.idStrategy);
    this.logger.info('schema ready');
  }

  async destroy(): Promise<void> {
    await this.db.destroy();
  }
}
