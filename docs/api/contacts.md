---
layout: doc
---

# ContactService

Available as `tracker.contacts`.

A `Contact` is a person at a company or employment agency who is relevant to your job search — a recruiter, hiring manager, team member you spoke to, or a referral. Contacts are independent entities that can be linked to one or more applications.

## The `Contact` type

| Field          | Type                            | Description                       |
| -------------- | ------------------------------- | --------------------------------- |
| `id`           | `string \| number`              | Primary key                       |
| `first_name`   | `string`                        | First name                        |
| `last_name`    | `string \| undefined`           | Last name                         |
| `email`        | `string \| undefined`           | Email address                     |
| `phone`        | `string \| undefined`           | Phone number                      |
| `title`        | `string \| undefined`           | Job title at their organisation   |
| `company_id`   | `string \| number \| undefined` | Link to a Company                 |
| `agency_id`    | `string \| number \| undefined` | Link to an EmploymentAgency       |
| `linkedin_url` | `string \| undefined`           | LinkedIn profile URL              |
| `notes`        | `string \| undefined`           | Free-text notes about the contact |
| `created_at`   | `Date`                          | Record creation timestamp         |
| `updated_at`   | `Date`                          | Last modification timestamp       |

## Methods

### `create(input)`

```typescript
tracker.contacts.create(input: CreateContactInput): Promise<Contact>
```

```typescript
const contact = await tracker.contacts.create({
  first_name: "Jane",
  last_name: "Smith",
  title: "Engineering Manager",
  email: "jane.smith@acme.com",
  phone: "+1 415 555 0100",
  company_id: company.id,
  linkedin_url: "https://linkedin.com/in/janesmith",
  notes: "Met at DevFest 2025. Very warm — suggested applying directly.",
});
```

**`CreateContactInput`**

| Field          | Type               | Required | Description                 |
| -------------- | ------------------ | -------- | --------------------------- |
| `first_name`   | `string`           | ✅       | First name                  |
| `last_name`    | `string`           | —        | Last name                   |
| `email`        | `string`           | —        | Email address               |
| `phone`        | `string`           | —        | Phone number                |
| `title`        | `string`           | —        | Job title                   |
| `company_id`   | `string \| number` | —        | Link to a Company           |
| `agency_id`    | `string \| number` | —        | Link to an EmploymentAgency |
| `linkedin_url` | `string`           | —        | LinkedIn profile URL        |
| `notes`        | `string`           | —        | Free-text notes             |

### `findById(id)`

```typescript
tracker.contacts.findById(id: string | number): Promise<Contact | null>
```

### `findAll()`

```typescript
tracker.contacts.findAll(): Promise<Contact[]>
```

### `findByCompany(companyId)`

```typescript
tracker.contacts.findByCompany(companyId: string | number): Promise<Contact[]>
```

Returns all contacts associated with the given company.

### `findByAgency(agencyId)`

```typescript
tracker.contacts.findByAgency(agencyId: string | number): Promise<Contact[]>
```

Returns all contacts associated with the given agency.

### `update(id, input)`

```typescript
tracker.contacts.update(id: string | number, input: UpdateContactInput): Promise<Contact | null>
```

### `delete(id)`

```typescript
tracker.contacts.delete(id: string | number): Promise<boolean>
```

Deletes the contact. Rows in the `contact_applications` junction table are removed via `ON DELETE CASCADE`.

## vCard export

### `toVCard(id)`

```typescript
tracker.contacts.toVCard(id: string | number): Promise<string | null>
```

Returns a [vCard 3.0](https://datatracker.ietf.org/doc/html/rfc2426) formatted string for the contact, or `null` if the contact does not exist.

```typescript
const vcf = await tracker.contacts.toVCard(contact.id);
// BEGIN:VCARD
// VERSION:3.0
// FN:Jane Smith
// N:Smith;Jane;;;
// TITLE:Engineering Manager
// EMAIL;TYPE=INTERNET:jane.smith@acme.com
// TEL;TYPE=VOICE:+1 415 555 0100
// URL:https://linkedin.com/in/janesmith
// REV:2026-04-03T12:00:00.000Z
// END:VCARD
```

You can write the output to a `.vcf` file or stream it directly as an HTTP response. See [vCard Export](/advanced/vcard) for details.
