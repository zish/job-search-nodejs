import type { Knex } from 'knex';
import type { Logger } from 'pino';
import type { Note, CreateNoteInput, UpdateNoteInput } from '../../types/index.js';
import type { IdGeneratorFn } from '../../id/index.js';
import { BaseRepository } from './base.repository.js';

export class NoteRepository extends BaseRepository<Note, CreateNoteInput> {
  constructor(db: Knex, idGenerator: IdGeneratorFn, logger: Logger) {
    super(db, 'notes', 'id', idGenerator, logger);
  }

  async create(input: CreateNoteInput): Promise<Note> {
    return this.insert(input);
  }

  async update(id: string | number, input: UpdateNoteInput): Promise<Note | null> {
    return this.patch(id, input);
  }

  async findByCompany(companyId: string | number): Promise<Note[]> {
    return this.db('notes').where({ company_id: companyId }).orderBy('created_at', 'desc').select<Note[]>();
  }

  async findByAgency(agencyId: string | number): Promise<Note[]> {
    return this.db('notes').where({ agency_id: agencyId }).orderBy('created_at', 'desc').select<Note[]>();
  }

  async findBySource(sourceId: string | number): Promise<Note[]> {
    return this.db('notes').where({ source_id: sourceId }).orderBy('created_at', 'desc').select<Note[]>();
  }
}
