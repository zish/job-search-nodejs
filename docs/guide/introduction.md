---
layout: doc
---

# Introduction

`@job-search/tracker` is a TypeScript library that gives you a structured, database-backed store for managing every aspect of a personal job search:

1. **Applications** — the core entity. Track the role title, employer, status, salary range, remote flag, applied date, and more.

2. **An immutable activity ledger** — every status change is recorded automatically as a system event. You can append your own free-text notes at any time.

```typescript
// Status changes write to the ledger automatically
await tracker.applications.updateStatus(id, "interview");

// You can also write your own entries
await tracker.applications.logNote(
  id,
  "Spoke with recruiter",
  "Call went well — next step is a technical screen.",
);
```

3. **Companies and Employment Agencies** — treated as separate entities because the relationship matters. A recruiter at an agency may refer you to a company; keeping them distinct lets you model that correctly.

4. **Job Sources** — the boards and websites where you found the listing (LinkedIn, Indeed, a company careers page). Linked to applications and notes.

5. **Contacts** — people at companies or agencies linked to your applications, with [vCard 3.0](/advanced/vcard) export built in.

6. **Notes** — free-text notes attached to a company, agency, or job source — not to the application. This keeps application data clean while still letting you record "I heard this company has a 6-month hiring freeze" against the company record.

## Why a library, not a full application?

`@job-search/tracker` is deliberately a library with a thin service layer, not a CLI tool or a web app. This means you can:

- Embed it in any Node.js application — REST API, CLI, Electron app, scripts
- Choose your own database and wire it up with a single Knex config object
- Bring your own Pino logger so log output flows through your existing infrastructure
- Extend any service or repository without forking

The [`app/`](https://github.com/your-org/job-search/tree/main/app) directory in the repository contains a complete example: an Express server with a REST API and a single-page web UI, powered by SQLite, that demonstrates every feature of the library.

## Data model overview

```
companies ──────────────────────────────┐
employment_agencies ─────────────────── ├──► job_applications ──► activity_ledger
job_sources ─────────────────────────── ┘         │
                                                   │
notes ──────── (company | agency | source)         ▼
contacts ────── (company | agency) ────────► contact_applications
```

See [Getting Started](/guide/getting-started) to install the library and run your first query in under five minutes.
