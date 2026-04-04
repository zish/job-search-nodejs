import type { Knex } from 'knex';
import type { Logger } from 'pino';

export type IdStrategy = 'db-native' | 'uuid' | 'sequential';

export type ApplicationStatus =
  | 'draft'
  | 'applied'
  | 'phone_screen'
  | 'interview'
  | 'offer'
  | 'accepted'
  | 'rejected'
  | 'withdrawn';

export type ActivityEntryType = 'system' | 'user';

export interface JobTrackerConfig {
  knex: Knex.Config;
  idStrategy?: IdStrategy;
  logger?: Logger;
}

// Company
export interface Company {
  id: string | number;
  name: string;
  website?: string;
  industry?: string;
  location?: string;
  created_at: Date;
  updated_at: Date;
}
export interface CreateCompanyInput {
  name: string;
  website?: string;
  industry?: string;
  location?: string;
}
export type UpdateCompanyInput = Partial<CreateCompanyInput>;

// Employment Agency
export interface EmploymentAgency {
  id: string | number;
  name: string;
  website?: string;
  location?: string;
  created_at: Date;
  updated_at: Date;
}
export interface CreateAgencyInput {
  name: string;
  website?: string;
  location?: string;
}
export type UpdateAgencyInput = Partial<CreateAgencyInput>;

// Job Source (LinkedIn, Indeed, etc.)
export interface JobSource {
  id: string | number;
  name: string;
  url?: string;
  created_at: Date;
  updated_at: Date;
}
export interface CreateJobSourceInput {
  name: string;
  url?: string;
}
export type UpdateJobSourceInput = Partial<CreateJobSourceInput>;

// Job Application
export interface JobApplication {
  application_id: string | number;
  title: string;
  company_id?: string | number;
  agency_id?: string | number;
  source_id?: string | number;
  status: ApplicationStatus;
  job_url?: string;
  job_description?: string;
  salary_min?: number;
  salary_max?: number;
  currency?: string;
  location?: string;
  remote?: boolean;
  applied_at?: Date;
  created_at: Date;
  updated_at: Date;
}
export interface CreateApplicationInput {
  title: string;
  company_id?: string | number;
  agency_id?: string | number;
  source_id?: string | number;
  status?: ApplicationStatus;
  job_url?: string;
  job_description?: string;
  salary_min?: number;
  salary_max?: number;
  currency?: string;
  location?: string;
  remote?: boolean;
  applied_at?: Date;
}
export type UpdateApplicationInput = Partial<CreateApplicationInput>;

// Activity Ledger
export interface ActivityEntry {
  id: string | number;
  application_id: string | number;
  entry_type: ActivityEntryType;
  event: string;
  details?: string;
  created_at: Date;
}
export interface CreateActivityInput {
  application_id: string | number;
  event: string;
  details?: string;
  entry_type?: ActivityEntryType;
}

// Note (linked to company and/or agency and/or job source)
export interface Note {
  id: string | number;
  content: string;
  company_id?: string | number;
  agency_id?: string | number;
  source_id?: string | number;
  created_at: Date;
  updated_at: Date;
}
export interface CreateNoteInput {
  content: string;
  company_id?: string | number;
  agency_id?: string | number;
  source_id?: string | number;
}
export type UpdateNoteInput = Partial<CreateNoteInput>;

// Contact
export interface Contact {
  id: string | number;
  first_name: string;
  last_name?: string;
  email?: string;
  phone?: string;
  title?: string;
  company_id?: string | number;
  agency_id?: string | number;
  linkedin_url?: string;
  notes?: string;
  created_at: Date;
  updated_at: Date;
}
export interface CreateContactInput {
  first_name: string;
  last_name?: string;
  email?: string;
  phone?: string;
  title?: string;
  company_id?: string | number;
  agency_id?: string | number;
  linkedin_url?: string;
  notes?: string;
}
export type UpdateContactInput = Partial<CreateContactInput>;

export interface ContactApplication {
  contact_id: string | number;
  application_id: string | number;
}
