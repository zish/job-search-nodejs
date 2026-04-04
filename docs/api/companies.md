---
layout: doc
---

# CompanyService

Available as `tracker.companies`.

A `Company` represents a direct employer — the organisation that is actually advertising the role. It is distinct from an [EmploymentAgency](/api/agencies), which acts as an intermediary.

## The `Company` type

| Field        | Type                  | Description                                                                     |
| ------------ | --------------------- | ------------------------------------------------------------------------------- |
| `id`         | `string \| number`    | Primary key — type depends on the active [ID strategy](/advanced/id-strategies) |
| `name`       | `string`              | Company name                                                                    |
| `website`    | `string \| undefined` | Company website URL                                                             |
| `industry`   | `string \| undefined` | Industry or sector                                                              |
| `location`   | `string \| undefined` | Headquarters or primary location                                                |
| `created_at` | `Date`                | Record creation timestamp                                                       |
| `updated_at` | `Date`                | Last modification timestamp                                                     |

## Methods

### `create(input)`

```typescript
tracker.companies.create(input: CreateCompanyInput): Promise<Company>
```

```typescript
const company = await tracker.companies.create({
  name: "Acme Corp",
  website: "https://acme.com",
  industry: "Technology",
  location: "San Francisco, CA",
});
```

**`CreateCompanyInput`**

| Field      | Type     | Required | Description         |
| ---------- | -------- | -------- | ------------------- |
| `name`     | `string` | ✅       | Company name        |
| `website`  | `string` | —        | Company website URL |
| `industry` | `string` | —        | Industry or sector  |
| `location` | `string` | —        | Location string     |

### `findById(id)`

```typescript
tracker.companies.findById(id: string | number): Promise<Company | null>
```

### `findAll()`

```typescript
tracker.companies.findAll(): Promise<Company[]>
```

### `search(name)`

```typescript
tracker.companies.search(name: string): Promise<Company[]>
```

Case-insensitive substring search on the `name` field.

```typescript
const results = await tracker.companies.search("acme");
```

### `update(id, input)`

```typescript
tracker.companies.update(id: string | number, input: UpdateCompanyInput): Promise<Company | null>
```

Partially updates a company. All fields in `UpdateCompanyInput` are optional.

```typescript
await tracker.companies.update(company.id, { industry: "FinTech" });
```

### `delete(id)`

```typescript
tracker.companies.delete(id: string | number): Promise<boolean>
```

Deletes the company. Foreign-key references in `job_applications`, `notes`, and `contacts` are set to `NULL` via `ON DELETE SET NULL`.
