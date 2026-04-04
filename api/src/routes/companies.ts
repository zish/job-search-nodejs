import { Router } from 'express';
import type { JobTracker } from '@job-search/tracker';
import { validateBody } from '../middleware/validate.js';
import { notFound } from '../middleware/error.js';
import { CreateCompanySchema, UpdateCompanySchema } from '../schemas/index.js';

export function companiesRouter(tracker: JobTracker): Router {
  const router = Router();

  // GET /companies
  router.get('/', async (_req, res, next) => {
    try {
      res.json(await tracker.companies.findAll());
    } catch (err) { next(err); }
  });

  // GET /companies/:id
  router.get('/:id', async (req, res, next) => {
    try {
      const company = await tracker.companies.findById(req.params.id);
      if (!company) return next(notFound('Company'));
      res.json(company);
    } catch (err) { next(err); }
  });

  // POST /companies
  router.post('/', validateBody(CreateCompanySchema), async (req, res, next) => {
    try {
      res.status(201).json(await tracker.companies.create(req.body));
    } catch (err) { next(err); }
  });

  // PATCH /companies/:id
  router.patch('/:id', validateBody(UpdateCompanySchema), async (req, res, next) => {
    try {
      const company = await tracker.companies.update(req.params.id, req.body);
      if (!company) return next(notFound('Company'));
      res.json(company);
    } catch (err) { next(err); }
  });

  // DELETE /companies/:id
  router.delete('/:id', async (req, res, next) => {
    try {
      const deleted = await tracker.companies.delete(req.params.id);
      if (!deleted) return next(notFound('Company'));
      res.status(204).send();
    } catch (err) { next(err); }
  });

  // GET /companies/:id/notes
  router.get('/:id/notes', async (req, res, next) => {
    try {
      res.json(await tracker.notes.findByCompany(req.params.id));
    } catch (err) { next(err); }
  });

  // GET /companies/:id/contacts
  router.get('/:id/contacts', async (req, res, next) => {
    try {
      res.json(await tracker.contacts.findByCompany(req.params.id));
    } catch (err) { next(err); }
  });

  return router;
}
