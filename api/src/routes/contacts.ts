import { Router } from 'express';
import type { JobTracker } from '@job-search/tracker';
import { validateBody } from '../middleware/validate.js';
import { notFound } from '../middleware/error.js';
import { CreateContactSchema, UpdateContactSchema } from '../schemas/index.js';

export function contactsRouter(tracker: JobTracker): Router {
  const router = Router();

  router.get('/', async (_req, res, next) => {
    try {
      res.json(await tracker.contacts.findAll());
    } catch (err) { next(err); }
  });

  router.get('/:id', async (req, res, next) => {
    try {
      const contact = await tracker.contacts.findById(req.params.id);
      if (!contact) return next(notFound('Contact'));
      res.json(contact);
    } catch (err) { next(err); }
  });

  router.post('/', validateBody(CreateContactSchema), async (req, res, next) => {
    try {
      res.status(201).json(await tracker.contacts.create(req.body));
    } catch (err) { next(err); }
  });

  router.patch('/:id', validateBody(UpdateContactSchema), async (req, res, next) => {
    try {
      const contact = await tracker.contacts.update(req.params.id, req.body);
      if (!contact) return next(notFound('Contact'));
      res.json(contact);
    } catch (err) { next(err); }
  });

  router.delete('/:id', async (req, res, next) => {
    try {
      const deleted = await tracker.contacts.delete(req.params.id);
      if (!deleted) return next(notFound('Contact'));
      res.status(204).send();
    } catch (err) { next(err); }
  });

  // GET /contacts/:id/vcard — returns vCard 3.0 text file download
  router.get('/:id/vcard', async (req, res, next) => {
    try {
      const vcard = await tracker.contacts.toVCard(req.params.id);
      if (!vcard) return next(notFound('Contact'));
      res
        .set('Content-Type', 'text/vcard; charset=utf-8')
        .set('Content-Disposition', `attachment; filename="contact-${req.params.id}.vcf"`)
        .send(vcard);
    } catch (err) { next(err); }
  });

  return router;
}
