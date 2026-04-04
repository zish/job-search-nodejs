---
layout: doc
---

# NoteService

Available as `tracker.notes`.

Notes are free-text observations attached to a **Company**, **EmploymentAgency**, or **JobSource** — not to an application. This keeps application data clean and structured while still allowing you to record context such as:

- "This company has a six-month hiring freeze."
- "TechRecruit tends to ghost candidates after the second round."
- "Roles on this board are usually 3–6 months out of date."

A note can be linked to more than one entity at the same time if that reflects reality.

## The `Note` type

| Field        | Type                            | Description                          |
| ------------ | ------------------------------- | ------------------------------------ |
| `id`         | `string \| number`              | Primary key                          |
| `content`    | `string`                        | The note body                        |
| `company_id` | `string \| number \| undefined` | Optional link to a Company           |
| `agency_id`  | `string \| number \| undefined` | Optional link to an EmploymentAgency |
| `source_id`  | `string \| number \| undefined` | Optional link to a JobSource         |
| `created_at` | `Date`                          | Record creation timestamp            |
| `updated_at` | `Date`                          | Last modification timestamp          |

## Methods

### `create(input)`

```typescript
tracker.notes.create(input: CreateNoteInput): Promise<Note>
```

```typescript
// Note about a company
await tracker.notes.create({
  content: "Strong engineering culture, no mandatory on-call for IC roles.",
  company_id: company.id,
});

// Note about an agency
await tracker.notes.create({
  content: "Very responsive recruiter. Prefers WhatsApp over email.",
  agency_id: agency.id,
});

// Note about a job board
await tracker.notes.create({
  content: "Postings here are usually 2–4 weeks old by the time they appear.",
  source_id: source.id,
});
```

**`CreateNoteInput`**

| Field        | Type               | Required | Description                 |
| ------------ | ------------------ | -------- | --------------------------- |
| `content`    | `string`           | ✅       | The note body               |
| `company_id` | `string \| number` | —        | Link to a Company           |
| `agency_id`  | `string \| number` | —        | Link to an EmploymentAgency |
| `source_id`  | `string \| number` | —        | Link to a JobSource         |

::: info At least one link recommended
A note with no linked entity is technically valid but has no contextual anchor. At least one of `company_id`, `agency_id`, or `source_id` should be set.
:::

### `findById(id)`

```typescript
tracker.notes.findById(id: string | number): Promise<Note | null>
```

### `findAll()`

```typescript
tracker.notes.findAll(): Promise<Note[]>
```

### `findByCompany(companyId)`

```typescript
tracker.notes.findByCompany(companyId: string | number): Promise<Note[]>
```

Returns all notes linked to the given company, ordered newest first.

### `findByAgency(agencyId)`

```typescript
tracker.notes.findByAgency(agencyId: string | number): Promise<Note[]>
```

Returns all notes linked to the given employment agency, ordered newest first.

### `findBySource(sourceId)`

```typescript
tracker.notes.findBySource(sourceId: string | number): Promise<Note[]>
```

Returns all notes linked to the given job source, ordered newest first.

### `update(id, input)`

```typescript
tracker.notes.update(id: string | number, input: UpdateNoteInput): Promise<Note | null>
```

Partially updates a note. All fields are optional.

### `delete(id)`

```typescript
tracker.notes.delete(id: string | number): Promise<boolean>
```
