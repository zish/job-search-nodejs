import { Router } from 'express';
import type { JobTracker, ApplicationStatus } from '@job-search/tracker';
import { validateBody } from '../middleware/validate.js';
import { notFound } from '../middleware/error.js';
import {
  CreateApplicationSchema,
  UpdateApplicationSchema,
  UpdateApplicationStatusSchema,
  CreateActivitySchema,
  ApplicationStatusSchema,
} from '../schemas/index.js';

export function applicationsRouter(tracker: JobTracker): Router {
  const router = Router();

  // GET /applications?status=applied
  router.get('/', async (req, res, next) => {
    try {
      const statusResult = ApplicationStatusSchema.optional().safeParse(req.query.status);
      if (!statusResult.success) {
        res.status(400).json({ error: 'Invalid status value', details: statusResult.error.flatten() });
        return;
      }
      const apps = statusResult.data
        ? await tracker.applications.findByStatus(statusResult.data as ApplicationStatus)
        : await tracker.applications.findAll();
      res.json(apps);
    } catch (err) { next(err); }
  });

  // GET /applications/:id
  router.get('/:id', async (req, res, next) => {
    try {
      const app = await tracker.applications.findById(req.params.id);
      if (!app) return next(notFound('Application'));
      res.json(app);
    } catch (err) { next(err); }
  });

  // POST /applications
  router.post('/', validateBody(CreateApplicationSchema), async (req, res, next) => {
    try {
      res.status(201).json(await tracker.applications.create(req.body));
    } catch (err) { next(err); }
  });

  // PATCH /applications/:id
  router.patch('/:id', validateBody(UpdateApplicationSchema), async (req, res, next) => {
    try {
      const app = await tracker.applications.update(req.params.id, req.body);
      if (!app) return next(notFound('Application'));
      res.json(app);
    } catch (err) { next(err); }
  });

  // PATCH /applications/:id/status
  router.patch('/:id/status', validateBody(UpdateApplicationStatusSchema), async (req, res, next) => {
    try {
      const app = await tracker.applications.updateStatus(req.params.id, req.body.status);
      if (!app) return next(notFound('Application'));
      res.json(app);
    } catch (err) { next(err); }
  });

  // DELETE /applications/:id
  router.delete('/:id', async (req, res, next) => {
    try {
      const deleted = await tracker.applications.delete(req.params.id);
      if (!deleted) return next(notFound('Application'));
      res.status(204).send();
    } catch (err) { next(err); }
  });

  // GET /applications/:id/activity
  router.get('/:id/activity', async (req, res, next) => {
    try {
      res.json(await tracker.applications.getActivity(req.params.id));
    } catch (err) { next(err); }
  });

  // POST /applications/:id/activity
  router.post('/:id/activity', validateBody(CreateActivitySchema), async (req, res, next) => {
    try {
      const entry = await tracker.applications.logNote(req.params.id, req.body.event, req.body.details);
      res.status(201).json(entry);
    } catch (err) { next(err); }
  });

  // GET /applications/:id/contacts
  router.get('/:id/contacts', async (req, res, next) => {
    try {
      res.json(await tracker.applications.getContacts(req.params.id));
    } catch (err) { next(err); }
  });

  // POST /applications/:id/contacts/:contactId
  router.post('/:id/contacts/:contactId', async (req, res, next) => {
    try {
      await tracker.applications.linkContact(req.params.id, req.params.contactId);
      res.status(204).send();
    } catch (err) { next(err); }
  });

  // DELETE /applications/:id/contacts/:contactId
  router.delete('/:id/contacts/:contactId', async (req, res, next) => {
    try {
      await tracker.applications.unlinkContact(req.params.id, req.params.contactId);
      res.status(204).send();
    } catch (err) { next(err); }
  });

  return router;
}
