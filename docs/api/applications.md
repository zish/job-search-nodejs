---
layout: doc
---

# ApplicationService

Available as `tracker.applications`.

Job applications are the central entity of the library. Every application has a primary key called `application_id` (not `id`) to make its role clear at a glance.

## Status lifecycle

```
draft → applied → phone_screen → interview → offer → accepted
                                                    → rejected
                                                    → withdrawn
```

Any transition between statuses is permitted. The library does not enforce a specific order — you are free to move backwards (e.g., from `interview` back to `applied`) if that reflects reality.

::: tip Automatic ledger entries
Every call to `updateStatus()` or `update()` that changes the `status` field automatically appends a `system` entry to the activity ledger:

```
status_changed — 'applied' → 'phone_screen'
```

:::

## Methods

### `create(input)`

```typescript
tracker.applications.create(input: CreateApplicationInput): Promise<JobApplication>
```

Creates a new application. Defaults `status` to `'draft'` if not provided. Automatically logs an `application_created` system event.

```typescript
const app = await tracker.applications.create({
  title: "Senior TypeScript Engineer",
  company_id: company.id, // link to a Company
  source_id: source.id, // link to a JobSource
  status: "applied",
  job_url: "https://acme.com/jobs/123",
  salary_min: 140_000,
  salary_max: 180_000,
  currency: "USD",
  location: "San Francisco, CA",
  remote: true,
  applied_at: new Date(),
});
```

**`CreateApplicationInput`**

| Field             | Type                | Required | Description                          |
| ----------------- | ------------------- | -------- | ------------------------------------ |
| `title`           | `string`            | ✅       | Job title                            |
| `company_id`      | `string \| number`  | —        | Link to a company                    |
| `agency_id`       | `string \| number`  | —        | Link to an employment agency         |
| `source_id`       | `string \| number`  | —        | Link to a job source                 |
| `status`          | `ApplicationStatus` | —        | Defaults to `'draft'`                |
| `job_url`         | `string`            | —        | URL of the job posting               |
| `job_description` | `string`            | —        | Full job description text            |
| `salary_min`      | `number`            | —        | Lower bound of salary range          |
| `salary_max`      | `number`            | —        | Upper bound of salary range          |
| `currency`        | `string`            | —        | ISO 4217 currency code, e.g. `'USD'` |
| `location`        | `string`            | —        | Job location                         |
| `remote`          | `boolean`           | —        | Whether the role is remote           |
| `applied_at`      | `Date`              | —        | Date the application was submitted   |

### `findById(id)`

```typescript
tracker.applications.findById(id: string | number): Promise<JobApplication | null>
```

Returns the application with the given `application_id`, or `null` if not found.

### `findAll()`

```typescript
tracker.applications.findAll(): Promise<JobApplication[]>
```

Returns all applications.

### `findByStatus(status)`

```typescript
tracker.applications.findByStatus(status: ApplicationStatus): Promise<JobApplication[]>
```

Returns all applications with the given status.

```typescript
const activeApps = await tracker.applications.findByStatus("interview");
```

### `update(id, input)`

```typescript
tracker.applications.update(id: string | number, input: UpdateApplicationInput): Promise<JobApplication | null>
```

Partially updates an application. If `status` is included and differs from the current value, a `status_changed` system event is written to the ledger.

### `updateStatus(id, status)`

```typescript
tracker.applications.updateStatus(id: string | number, status: ApplicationStatus): Promise<JobApplication | null>
```

Convenience method for changing status only. Equivalent to calling `update(id, { status })`.

```typescript
await tracker.applications.updateStatus(app.application_id, "offer");
```

### `delete(id)`

```typescript
tracker.applications.delete(id: string | number): Promise<boolean>
```

Deletes the application and all associated activity ledger entries (via `CASCADE`). Returns `true` if a row was deleted.

## Activity ledger

### `getActivity(id)`

```typescript
tracker.applications.getActivity(id: string | number): Promise<ActivityEntry[]>
```

Returns all activity ledger entries for the application, ordered by `created_at` ascending.

```typescript
const entries = await tracker.applications.getActivity(app.application_id);
// [
//   { entry_type: 'system', event: 'application_created', ... },
//   { entry_type: 'system', event: 'status_changed', details: "'applied' → 'phone_screen'", ... },
//   { entry_type: 'user',   event: 'Spoke with recruiter', details: '...', ... },
// ]
```

**`ActivityEntry`**

| Field            | Type                  | Description                                |
| ---------------- | --------------------- | ------------------------------------------ |
| `id`             | `string \| number`    | Entry ID                                   |
| `application_id` | `string \| number`    | Parent application                         |
| `entry_type`     | `'system' \| 'user'`  | Whether written by the library or the user |
| `event`          | `string`              | Short event name or title                  |
| `details`        | `string \| undefined` | Optional longer description                |
| `created_at`     | `Date`                | When the entry was created                 |

### `logNote(id, event, details?)`

```typescript
tracker.applications.logNote(
  id: string | number,
  event: string,
  details?: string
): Promise<ActivityEntry>
```

Appends a `user` entry to the activity ledger.

```typescript
await tracker.applications.logNote(
  app.application_id,
  "Reference check requested",
  "HR asked for two references. Sent Jane and Bob.",
);
```

## Contacts

### `linkContact(applicationId, contactId)`

```typescript
tracker.applications.linkContact(
  applicationId: string | number,
  contactId: string | number
): Promise<void>
```

Links a contact to an application. Duplicate links are silently ignored. Automatically logs a `contact_linked` system event.

### `unlinkContact(applicationId, contactId)`

```typescript
tracker.applications.unlinkContact(
  applicationId: string | number,
  contactId: string | number
): Promise<void>
```

Removes a contact link from an application. Logs a `contact_unlinked` system event.

### `getContacts(applicationId)`

```typescript
tracker.applications.getContacts(applicationId: string | number): Promise<Contact[]>
```

Returns all contacts linked to an application.
