import type { NoteRepository } from '../db/repositories/note.repository.js';
import type { Logger } from 'pino';
import type { Note, CreateNoteInput, UpdateNoteInput } from '../types/index.js';

export class NoteService {
  constructor(private readonly repo: NoteRepository, private readonly logger: Logger) {}

  async create(input: CreateNoteInput): Promise<Note> {
    const note = await this.repo.create(input);
    this.logger.info({ id: note.id }, 'note created');
    return note;
  }

  async findById(id: string | number): Promise<Note | null> {
    return this.repo.findById(id);
  }

  async findAll(): Promise<Note[]> {
    return this.repo.findAll();
  }

  async findByCompany(companyId: string | number): Promise<Note[]> {
    return this.repo.findByCompany(companyId);
  }

  async findByAgency(agencyId: string | number): Promise<Note[]> {
    return this.repo.findByAgency(agencyId);
  }

  async findBySource(sourceId: string | number): Promise<Note[]> {
    return this.repo.findBySource(sourceId);
  }

  async update(id: string | number, input: UpdateNoteInput): Promise<Note | null> {
    return this.repo.update(id, input);
  }

  async delete(id: string | number): Promise<boolean> {
    return this.repo.delete(id);
  }
}
