import { Router } from 'express';
import type { JobTracker } from '@job-search/tracker';
import { validateBody } from '../middleware/validate.js';
import { notFound } from '../middleware/error.js';
import { CreateAgencySchema, UpdateAgencySchema } from '../schemas/index.js';

export function agenciesRouter(tracker: JobTracker): Router {
  const router = Router();

  router.get('/', async (_req, res, next) => {
    try {
      res.json(await tracker.agencies.findAll());
    } catch (err) { next(err); }
  });

  router.get('/:id', async (req, res, next) => {
    try {
      const agency = await tracker.agencies.findById(req.params.id);
      if (!agency) return next(notFound('Agency'));
      res.json(agency);
    } catch (err) { next(err); }
  });

  router.post('/', validateBody(CreateAgencySchema), async (req, res, next) => {
    try {
      res.status(201).json(await tracker.agencies.create(req.body));
    } catch (err) { next(err); }
  });

  router.patch('/:id', validateBody(UpdateAgencySchema), async (req, res, next) => {
    try {
      const agency = await tracker.agencies.update(req.params.id, req.body);
      if (!agency) return next(notFound('Agency'));
      res.json(agency);
    } catch (err) { next(err); }
  });

  router.delete('/:id', async (req, res, next) => {
    try {
      const deleted = await tracker.agencies.delete(req.params.id);
      if (!deleted) return next(notFound('Agency'));
      res.status(204).send();
    } catch (err) { next(err); }
  });

  router.get('/:id/notes', async (req, res, next) => {
    try {
      res.json(await tracker.notes.findByAgency(req.params.id));
    } catch (err) { next(err); }
  });

  router.get('/:id/contacts', async (req, res, next) => {
    try {
      res.json(await tracker.contacts.findByAgency(req.params.id));
    } catch (err) { next(err); }
  });

  return router;
}
