---
layout: doc
---

# AgencyService

Available as `tracker.agencies`.

An `EmploymentAgency` is a staffing or recruiting firm that acts as an intermediary between you and potential employers. Keeping agencies as a separate entity from [companies](/api/companies) means you can model the "agency referred me to this company" relationship precisely, and attach notes or contacts to the agency independently.

## The `EmploymentAgency` type

| Field        | Type                  | Description                                                                     |
| ------------ | --------------------- | ------------------------------------------------------------------------------- |
| `id`         | `string \| number`    | Primary key — type depends on the active [ID strategy](/advanced/id-strategies) |
| `name`       | `string`              | Agency name                                                                     |
| `website`    | `string \| undefined` | Agency website URL                                                              |
| `location`   | `string \| undefined` | Office location                                                                 |
| `created_at` | `Date`                | Record creation timestamp                                                       |
| `updated_at` | `Date`                | Last modification timestamp                                                     |

## Methods

### `create(input)`

```typescript
tracker.agencies.create(input: CreateAgencyInput): Promise<EmploymentAgency>
```

```typescript
const agency = await tracker.agencies.create({
  name: "TechRecruit",
  website: "https://techrecruit.com",
  location: "New York, NY",
});
```

**`CreateAgencyInput`**

| Field      | Type     | Required | Description        |
| ---------- | -------- | -------- | ------------------ |
| `name`     | `string` | ✅       | Agency name        |
| `website`  | `string` | —        | Agency website URL |
| `location` | `string` | —        | Location string    |

### `findById(id)`

```typescript
tracker.agencies.findById(id: string | number): Promise<EmploymentAgency | null>
```

### `findAll()`

```typescript
tracker.agencies.findAll(): Promise<EmploymentAgency[]>
```

### `search(name)`

```typescript
tracker.agencies.search(name: string): Promise<EmploymentAgency[]>
```

Case-insensitive substring search on the `name` field.

### `update(id, input)`

```typescript
tracker.agencies.update(id: string | number, input: UpdateAgencyInput): Promise<EmploymentAgency | null>
```

### `delete(id)`

```typescript
tracker.agencies.delete(id: string | number): Promise<boolean>
```

Deletes the agency. Foreign-key references in `job_applications`, `notes`, and `contacts` are set to `NULL` via `ON DELETE SET NULL`.

## Linking an application to an agency

When creating an application sourced through a recruiter, set `agency_id` instead of (or in addition to) `company_id`:

```typescript
// Application sourced through a recruiting agency
const app = await tracker.applications.create({
  title: "Staff Engineer",
  agency_id: agency.id, // the recruiter
  company_id: company.id, // the end employer, if known
  status: "applied",
});
```
