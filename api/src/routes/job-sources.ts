import { Router } from 'express';
import type { JobTracker } from '@job-search/tracker';
import { validateBody } from '../middleware/validate.js';
import { notFound } from '../middleware/error.js';
import { CreateJobSourceSchema, UpdateJobSourceSchema } from '../schemas/index.js';

export function jobSourcesRouter(tracker: JobTracker): Router {
  const router = Router();

  router.get('/', async (_req, res, next) => {
    try {
      res.json(await tracker.jobSources.findAll());
    } catch (err) { next(err); }
  });

  router.get('/:id', async (req, res, next) => {
    try {
      const source = await tracker.jobSources.findById(req.params.id);
      if (!source) return next(notFound('Job source'));
      res.json(source);
    } catch (err) { next(err); }
  });

  router.post('/', validateBody(CreateJobSourceSchema), async (req, res, next) => {
    try {
      res.status(201).json(await tracker.jobSources.create(req.body));
    } catch (err) { next(err); }
  });

  router.patch('/:id', validateBody(UpdateJobSourceSchema), async (req, res, next) => {
    try {
      const source = await tracker.jobSources.update(req.params.id, req.body);
      if (!source) return next(notFound('Job source'));
      res.json(source);
    } catch (err) { next(err); }
  });

  router.delete('/:id', async (req, res, next) => {
    try {
      const deleted = await tracker.jobSources.delete(req.params.id);
      if (!deleted) return next(notFound('Job source'));
      res.status(204).send();
    } catch (err) { next(err); }
  });

  router.get('/:id/notes', async (req, res, next) => {
    try {
      res.json(await tracker.notes.findBySource(req.params.id));
    } catch (err) { next(err); }
  });

  return router;
}
