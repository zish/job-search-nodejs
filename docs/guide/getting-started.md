---
layout: doc
---

# Getting Started

## Prerequisites

- Node.js 18 or later
- TypeScript 5.x (recommended; the library ships full `.d.ts` declarations)
- A supported Knex database driver — see [Database Backends](/advanced/database-backends)

## Installation

Install the library and Knex together. Knex is a peer dependency.

::: code-group

```bash [npm]
npm install @job-search/tracker knex
```

```bash [pnpm]
pnpm add @job-search/tracker knex
```

```bash [yarn]
yarn add @job-search/tracker knex
```

:::

Then add the database driver for your chosen backend:

::: code-group

```bash [SQLite (file-based)]
npm install better-sqlite3
```

```bash [PostgreSQL]
npm install pg
```

```bash [MySQL / MariaDB]
npm install mysql2
```

:::

## Create a `JobTracker` instance

The `JobTracker` class is the single entry point for the entire library. Pass it a [Knex configuration object](https://knexjs.org/guide/#configuration-options) and call `initialize()` once on startup.

```typescript
import { JobTracker } from "@job-search/tracker";

const tracker = new JobTracker({
  knex: {
    client: "better-sqlite3",
    connection: { filename: "./job-search.db" },
    useNullAsDefault: true,
  },
});

// Creates all tables if they do not already exist. Safe to call on every startup.
await tracker.initialize();
```

`initialize()` is idempotent — it checks for each table before creating it, so calling it on every application startup is safe.

## Your first application

```typescript
// 1. Create the employer
const company = await tracker.companies.create({
  name: "Acme Corp",
  website: "https://acme.com",
  industry: "Technology",
  location: "San Francisco, CA",
});

// 2. Record where you found the listing
const source = await tracker.jobSources.create({
  name: "LinkedIn",
  url: "https://linkedin.com/jobs",
});

// 3. Create the application
const app = await tracker.applications.create({
  title: "Senior TypeScript Engineer",
  company_id: company.id,
  source_id: source.id,
  status: "applied",
  job_url: "https://acme.com/jobs/123",
  applied_at: new Date(),
});

console.log(app.application_id); // e.g. "a3f1c2d4-..."  (UUID strategy)
```

## Advance through the status lifecycle

```typescript
// Move the application forward — the ledger is written automatically
await tracker.applications.updateStatus(app.application_id, "phone_screen");
await tracker.applications.updateStatus(app.application_id, "interview");

// Add your own note to the ledger
await tracker.applications.logNote(
  app.application_id,
  "Technical interview completed",
  "Two-hour session with the platform team. Felt confident on the systems design question.",
);

// Read the full audit trail
const ledger = await tracker.applications.getActivity(app.application_id);
ledger.forEach((e) => console.log(`[${e.entry_type}] ${e.event}`));
// [system] application_created
// [system] status_changed — 'applied' → 'phone_screen'
// [system] status_changed — 'phone_screen' → 'interview'
// [user]   Technical interview completed
```

## Add a contact

```typescript
const contact = await tracker.contacts.create({
  first_name: "Jane",
  last_name: "Smith",
  title: "Engineering Manager",
  email: "jane.smith@acme.com",
  company_id: company.id,
  linkedin_url: "https://linkedin.com/in/janesmith",
});

// Link the contact to the application
await tracker.applications.linkContact(app.application_id, contact.id);

// Download as a vCard
const vcf = await tracker.contacts.toVCard(contact.id);
// BEGIN:VCARD\r\nVERSION:3.0\r\n...
```

## Next steps

- [Configuration](/guide/configuration) — full reference for all `JobTrackerConfig` options
- [ID Strategies](/advanced/id-strategies) — choose how primary keys are generated
- [Database Backends](/advanced/database-backends) — Knex configs for every supported database
- [API Reference](/api/) — complete method signatures for every service
