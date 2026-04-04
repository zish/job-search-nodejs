---
layout: doc
---

# JobTracker

`JobTracker` is the single entry point for the library. Construct one instance per database connection, call `initialize()` once, and then use its service properties.

```typescript
import { JobTracker } from "@job-search/tracker";

const tracker = new JobTracker(config);
await tracker.initialize();
```

## Constructor

```typescript
new JobTracker(config: JobTrackerConfig): JobTracker
```

| Parameter           | Type          | Required | Description                                                                            |
| ------------------- | ------------- | -------- | -------------------------------------------------------------------------------------- |
| `config.knex`       | `Knex.Config` | ✅       | Any valid [Knex configuration object](https://knexjs.org/guide/#configuration-options) |
| `config.idStrategy` | `IdStrategy`  | —        | Overrides the `package.json` setting. See [ID Strategies](/advanced/id-strategies)     |
| `config.logger`     | `pino.Logger` | —        | Bring your own Pino logger. Defaults to `pino({ name: 'job-tracker' })`                |

## Properties

| Property               | Type                                      | Description                                                  |
| ---------------------- | ----------------------------------------- | ------------------------------------------------------------ |
| `tracker.applications` | [`ApplicationService`](/api/applications) | Create, update, delete, and query job applications           |
| `tracker.companies`    | [`CompanyService`](/api/companies)        | Manage companies                                             |
| `tracker.agencies`     | [`AgencyService`](/api/agencies)          | Manage employment agencies                                   |
| `tracker.contacts`     | [`ContactService`](/api/contacts)         | Manage contacts, with vCard export                           |
| `tracker.notes`        | [`NoteService`](/api/notes)               | Manage notes linked to companies, agencies, or job sources   |
| `tracker.jobSources`   | [`JobSourceService`](/api/job-sources)    | Manage job boards and source websites                        |
| `tracker.db`           | `Knex`                                    | The underlying Knex instance, for advanced or direct queries |
| `tracker.logger`       | `pino.Logger`                             | The active logger instance                                   |
| `tracker.idStrategy`   | `IdStrategy`                              | The resolved ID strategy in use                              |

## Methods

### `initialize()`

```typescript
tracker.initialize(): Promise<void>
```

Creates all eight database tables if they do not already exist. Safe to call on every startup — it is fully idempotent.

**Tables created:**

- `companies`
- `employment_agencies`
- `job_sources`
- `job_applications`
- `activity_ledger`
- `notes`
- `contacts`
- `contact_applications`

### `destroy()`

```typescript
tracker.destroy(): Promise<void>
```

Destroys the Knex connection pool. Call this when shutting down a short-lived script or when tearing down in tests.

## Types exported from the library

All types are re-exported from the top-level `@job-search/tracker` import.

```typescript
import type {
  JobTrackerConfig,
  IdStrategy,
  ApplicationStatus,
  ActivityEntryType,
  Company,
  CreateCompanyInput,
  UpdateCompanyInput,
  EmploymentAgency,
  CreateAgencyInput,
  UpdateAgencyInput,
  JobSource,
  CreateJobSourceInput,
  UpdateJobSourceInput,
  JobApplication,
  CreateApplicationInput,
  UpdateApplicationInput,
  ActivityEntry,
  CreateActivityInput,
  Note,
  CreateNoteInput,
  UpdateNoteInput,
  Contact,
  CreateContactInput,
  UpdateContactInput,
  ContactApplication,
} from "@job-search/tracker";
```

### `ApplicationStatus`

```typescript
type ApplicationStatus =
  | "draft"
  | "applied"
  | "phone_screen"
  | "interview"
  | "offer"
  | "accepted"
  | "rejected"
  | "withdrawn";
```

### `IdStrategy`

```typescript
type IdStrategy = "db-native" | "uuid" | "sequential";
```

### `ActivityEntryType`

```typescript
type ActivityEntryType = "system" | "user";
```
