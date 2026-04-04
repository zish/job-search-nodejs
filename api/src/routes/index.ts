import { Router } from 'express';
import type { JobTracker } from '@job-search/tracker';
import { companiesRouter } from './companies.js';
import { agenciesRouter } from './agencies.js';
import { jobSourcesRouter } from './job-sources.js';
import { applicationsRouter } from './applications.js';
import { contactsRouter } from './contacts.js';
import { notesRouter } from './notes.js';

export function createRouter(tracker: JobTracker): Router {
  const router = Router();
  router.use('/companies', companiesRouter(tracker));
  router.use('/agencies', agenciesRouter(tracker));
  router.use('/job-sources', jobSourcesRouter(tracker));
  router.use('/applications', applicationsRouter(tracker));
  router.use('/contacts', contactsRouter(tracker));
  router.use('/notes', notesRouter(tracker));
  return router;
}
