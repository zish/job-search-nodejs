import type { Knex } from 'knex';
import type { IdStrategy } from '../types/index.js';

function addIdColumn(table: Knex.CreateTableBuilder, colName: string, strategy: IdStrategy): void {
  if (strategy === 'db-native') {
    table.increments(colName).primary();
  } else if (strategy === 'uuid') {
    table.string(colName, 36).primary();
  } else {
    // sequential
    table.integer(colName).primary();
  }
}

export async function createSchema(db: Knex, strategy: IdStrategy): Promise<void> {
  // companies
  if (!(await db.schema.hasTable('companies'))) {
    await db.schema.createTable('companies', (t) => {
      addIdColumn(t, 'id', strategy);
      t.string('name').notNullable();
      t.string('website');
      t.string('industry');
      t.string('location');
      t.timestamp('created_at');
      t.timestamp('updated_at');
    });
  }

  // employment_agencies
  if (!(await db.schema.hasTable('employment_agencies'))) {
    await db.schema.createTable('employment_agencies', (t) => {
      addIdColumn(t, 'id', strategy);
      t.string('name').notNullable();
      t.string('website');
      t.string('location');
      t.timestamp('created_at');
      t.timestamp('updated_at');
    });
  }

  // job_sources
  if (!(await db.schema.hasTable('job_sources'))) {
    await db.schema.createTable('job_sources', (t) => {
      addIdColumn(t, 'id', strategy);
      t.string('name').notNullable();
      t.string('url');
      t.timestamp('created_at');
      t.timestamp('updated_at');
    });
  }

  // job_applications
  // Note: FK columns use t.string() for SQLite compatibility across all ID strategies.
  // SQLite does not enforce FK types strictly, so string columns work even when the
  // referenced PK is an integer. For production databases with strict type enforcement,
  // FK column types should match the PK type of the referenced table.
  if (!(await db.schema.hasTable('job_applications'))) {
    await db.schema.createTable('job_applications', (t) => {
      addIdColumn(t, 'application_id', strategy);
      t.string('title').notNullable();
      t.string('company_id').references('id').inTable('companies').onDelete('SET NULL');
      t.string('agency_id').references('id').inTable('employment_agencies').onDelete('SET NULL');
      t.string('source_id').references('id').inTable('job_sources').onDelete('SET NULL');
      t.string('status').notNullable().defaultTo('draft');
      t.string('job_url');
      t.text('job_description');
      t.integer('salary_min');
      t.integer('salary_max');
      t.string('currency', 10);
      t.string('location');
      t.boolean('remote').defaultTo(false);
      t.timestamp('applied_at');
      t.timestamp('created_at');
      t.timestamp('updated_at');
    });
  }

  // activity_ledger
  if (!(await db.schema.hasTable('activity_ledger'))) {
    await db.schema.createTable('activity_ledger', (t) => {
      addIdColumn(t, 'id', strategy);
      t.string('application_id').notNullable().references('application_id').inTable('job_applications').onDelete('CASCADE');
      t.string('entry_type').notNullable().defaultTo('user');
      t.string('event').notNullable();
      t.text('details');
      t.timestamp('created_at');
    });
  }

  // notes
  if (!(await db.schema.hasTable('notes'))) {
    await db.schema.createTable('notes', (t) => {
      addIdColumn(t, 'id', strategy);
      t.text('content').notNullable();
      t.string('company_id').references('id').inTable('companies').onDelete('SET NULL');
      t.string('agency_id').references('id').inTable('employment_agencies').onDelete('SET NULL');
      t.string('source_id').references('id').inTable('job_sources').onDelete('SET NULL');
      t.timestamp('created_at');
      t.timestamp('updated_at');
    });
  }

  // contacts
  if (!(await db.schema.hasTable('contacts'))) {
    await db.schema.createTable('contacts', (t) => {
      addIdColumn(t, 'id', strategy);
      t.string('first_name').notNullable();
      t.string('last_name');
      t.string('email');
      t.string('phone');
      t.string('title');
      t.string('company_id').references('id').inTable('companies').onDelete('SET NULL');
      t.string('agency_id').references('id').inTable('employment_agencies').onDelete('SET NULL');
      t.string('linkedin_url');
      t.text('notes');
      t.timestamp('created_at');
      t.timestamp('updated_at');
    });
  }

  // contact_applications (junction table)
  if (!(await db.schema.hasTable('contact_applications'))) {
    await db.schema.createTable('contact_applications', (t) => {
      t.string('contact_id').notNullable().references('id').inTable('contacts').onDelete('CASCADE');
      t.string('application_id').notNullable().references('application_id').inTable('job_applications').onDelete('CASCADE');
      t.primary(['contact_id', 'application_id']);
    });
  }
}
