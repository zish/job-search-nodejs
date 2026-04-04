import { z } from 'zod';

// ── Shared ────────────────────────────────────────────────────────────────────

export const ApplicationStatusSchema = z.enum([
  'draft',
  'applied',
  'phone_screen',
  'interview',
  'offer',
  'accepted',
  'rejected',
  'withdrawn',
]);

// ── Company ───────────────────────────────────────────────────────────────────

export const CreateCompanySchema = z.object({
  name: z.string().min(1, 'name is required'),
  website: z.string().url('website must be a valid URL').optional(),
  industry: z.string().optional(),
  location: z.string().optional(),
});

export const UpdateCompanySchema = CreateCompanySchema.partial();

// ── Employment Agency ─────────────────────────────────────────────────────────

export const CreateAgencySchema = z.object({
  name: z.string().min(1, 'name is required'),
  website: z.string().url('website must be a valid URL').optional(),
  location: z.string().optional(),
});

export const UpdateAgencySchema = CreateAgencySchema.partial();

// ── Job Source ────────────────────────────────────────────────────────────────

export const CreateJobSourceSchema = z.object({
  name: z.string().min(1, 'name is required'),
  url: z.string().url('url must be a valid URL').optional(),
});

export const UpdateJobSourceSchema = CreateJobSourceSchema.partial();

// ── Job Application ───────────────────────────────────────────────────────────

export const CreateApplicationSchema = z.object({
  title: z.string().min(1, 'title is required'),
  company_id: z.union([z.string(), z.number()]).optional(),
  agency_id: z.union([z.string(), z.number()]).optional(),
  source_id: z.union([z.string(), z.number()]).optional(),
  status: ApplicationStatusSchema.optional(),
  job_url: z.string().url('job_url must be a valid URL').optional(),
  job_description: z.string().optional(),
  salary_min: z.number().int().positive().optional(),
  salary_max: z.number().int().positive().optional(),
  currency: z.string().length(3, 'currency must be a 3-character ISO 4217 code').optional(),
  location: z.string().optional(),
  remote: z.boolean().optional(),
  applied_at: z.coerce.date().optional(),
});

export const UpdateApplicationSchema = CreateApplicationSchema.partial();

export const UpdateApplicationStatusSchema = z.object({
  status: ApplicationStatusSchema,
});

// ── Activity ──────────────────────────────────────────────────────────────────

export const CreateActivitySchema = z.object({
  event: z.string().min(1, 'event is required'),
  details: z.string().optional(),
});

// ── Note ──────────────────────────────────────────────────────────────────────

export const CreateNoteSchema = z.object({
  content: z.string().min(1, 'content is required'),
  company_id: z.union([z.string(), z.number()]).optional(),
  agency_id: z.union([z.string(), z.number()]).optional(),
  source_id: z.union([z.string(), z.number()]).optional(),
});

export const UpdateNoteSchema = CreateNoteSchema.partial();

// ── Contact ───────────────────────────────────────────────────────────────────

export const CreateContactSchema = z.object({
  first_name: z.string().min(1, 'first_name is required'),
  last_name: z.string().optional(),
  email: z.string().email('email must be a valid email address').optional(),
  phone: z.string().optional(),
  title: z.string().optional(),
  company_id: z.union([z.string(), z.number()]).optional(),
  agency_id: z.union([z.string(), z.number()]).optional(),
  linkedin_url: z.string().url('linkedin_url must be a valid URL').optional(),
  notes: z.string().optional(),
});

export const UpdateContactSchema = CreateContactSchema.partial();
