---
layout: doc
---

# JobSourceService

Available as `tracker.jobSources`.

A `JobSource` represents a website or channel where you discovered a job listing — LinkedIn, Indeed, a company's own careers page, a recruiter email, a referral, and so on. Linking applications to their source lets you track which channels are most productive for your search.

## The `JobSource` type

| Field        | Type                  | Description                    |
| ------------ | --------------------- | ------------------------------ |
| `id`         | `string \| number`    | Primary key                    |
| `name`       | `string`              | Source name, e.g. `'LinkedIn'` |
| `url`        | `string \| undefined` | URL of the source website      |
| `created_at` | `Date`                | Record creation timestamp      |
| `updated_at` | `Date`                | Last modification timestamp    |

## Methods

### `create(input)`

```typescript
tracker.jobSources.create(input: CreateJobSourceInput): Promise<JobSource>
```

```typescript
const linkedin = await tracker.jobSources.create({
  name: "LinkedIn",
  url: "https://linkedin.com/jobs",
});

const referral = await tracker.jobSources.create({
  name: "Employee Referral",
});
```

**`CreateJobSourceInput`**

| Field  | Type     | Required | Description                 |
| ------ | -------- | -------- | --------------------------- |
| `name` | `string` | ✅       | Display name for the source |
| `url`  | `string` | —        | Website URL                 |

### `findById(id)`

```typescript
tracker.jobSources.findById(id: string | number): Promise<JobSource | null>
```

### `findAll()`

```typescript
tracker.jobSources.findAll(): Promise<JobSource[]>
```

### `update(id, input)`

```typescript
tracker.jobSources.update(id: string | number, input: UpdateJobSourceInput): Promise<JobSource | null>
```

### `delete(id)`

```typescript
tracker.jobSources.delete(id: string | number): Promise<boolean>
```

Deletes the job source. Foreign-key references in `job_applications` and `notes` are set to `NULL` via `ON DELETE SET NULL`.

## Linking a source to an application

```typescript
const app = await tracker.applications.create({
  title: "Staff Engineer",
  company_id: company.id,
  source_id: linkedin.id, // where you found the listing
  status: "applied",
});
```

## Attaching notes to a source

```typescript
await tracker.notes.create({
  content:
    "Postings here tend to be 3–4 weeks stale. Apply directly on the company site.",
  source_id: linkedin.id,
});

const notes = await tracker.notes.findBySource(linkedin.id);
```
