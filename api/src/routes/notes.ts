import { Router } from 'express';
import type { JobTracker } from '@job-search/tracker';
import { validateBody } from '../middleware/validate.js';
import { notFound } from '../middleware/error.js';
import { CreateNoteSchema, UpdateNoteSchema } from '../schemas/index.js';

export function notesRouter(tracker: JobTracker): Router {
  const router = Router();

  router.get('/', async (_req, res, next) => {
    try {
      res.json(await tracker.notes.findAll());
    } catch (err) { next(err); }
  });

  router.get('/:id', async (req, res, next) => {
    try {
      const note = await tracker.notes.findById(req.params.id);
      if (!note) return next(notFound('Note'));
      res.json(note);
    } catch (err) { next(err); }
  });

  router.post('/', validateBody(CreateNoteSchema), async (req, res, next) => {
    try {
      res.status(201).json(await tracker.notes.create(req.body));
    } catch (err) { next(err); }
  });

  router.patch('/:id', validateBody(UpdateNoteSchema), async (req, res, next) => {
    try {
      const note = await tracker.notes.update(req.params.id, req.body);
      if (!note) return next(notFound('Note'));
      res.json(note);
    } catch (err) { next(err); }
  });

  router.delete('/:id', async (req, res, next) => {
    try {
      const deleted = await tracker.notes.delete(req.params.id);
      if (!deleted) return next(notFound('Note'));
      res.status(204).send();
    } catch (err) { next(err); }
  });

  return router;
}
