---
layout: doc
---

# vCard Export

Any contact stored in the library can be exported as a [vCard 3.0](https://datatracker.ietf.org/doc/html/rfc2426) (`.vcf`) file, the standard format for portable contact information. vCard files can be imported directly into Gmail Contacts, Apple Contacts, Outlook, and virtually any address book application.

## Generating a vCard

```typescript
const vcf = await tracker.contacts.toVCard(contact.id);
// Returns null if the contact does not exist
```

The result is a UTF-8 string with CRLF (`\r\n`) line endings, as required by the spec.

### Example output

```
BEGIN:VCARD
VERSION:3.0
FN:Jane Smith
N:Smith;Jane;;;
TITLE:Engineering Manager
EMAIL;TYPE=INTERNET:jane.smith@acme.com
TEL;TYPE=VOICE:+1 415 555 0100
URL:https://linkedin.com/in/janesmith
NOTE:Met at DevFest 2025. Very warm — suggested applying directly.
REV:2026-04-03T12:00:00.000Z
END:VCARD
```

### Field mapping

| vCard field           | Source (`Contact`)                             |
| --------------------- | ---------------------------------------------- |
| `FN`                  | `first_name` + `last_name` joined with a space |
| `N`                   | `last_name;first_name;;;`                      |
| `TITLE`               | `title`                                        |
| `EMAIL;TYPE=INTERNET` | `email`                                        |
| `TEL;TYPE=VOICE`      | `phone`                                        |
| `URL`                 | `linkedin_url`                                 |
| `NOTE`                | `notes`                                        |
| `REV`                 | Current timestamp (ISO 8601)                   |

Fields with no value are omitted from the output.

## Serving a vCard from an Express route

The example application exposes each contact as a downloadable `.vcf` file:

```typescript
router.get("/contacts/:id/vcard", async (req, res) => {
  const vcf = await tracker.contacts.toVCard(req.params.id);

  if (!vcf) {
    return res.status(404).json({ error: "Contact not found" });
  }

  res
    .set("Content-Type", "text/vcard; charset=utf-8")
    .set(
      "Content-Disposition",
      `attachment; filename="contact-${req.params.id}.vcf"`,
    )
    .send(vcf);
});
```

`Content-Disposition: attachment` causes the browser to download the file rather than display it. Most operating systems will open `.vcf` files with the default contacts application on double-click.

## Writing to disk

```typescript
import { writeFileSync } from "fs";

const vcf = await tracker.contacts.toVCard(contact.id);

if (vcf) {
  writeFileSync(`./contacts/${contact.id}.vcf`, vcf, "utf-8");
}
```

## Special character escaping

The vCard generator escapes the following characters in all field values to comply with the spec:

| Character       | Escaped as |
| --------------- | ---------- |
| `\` (backslash) | `\\`       |
| `,` (comma)     | `\,`       |
| `;` (semicolon) | `\;`       |
| newline         | `\n`       |

This means multi-line notes are preserved correctly across all vCard-compatible applications.

## Using `toVCard` directly

The generator function is also exported at the top level if you want to convert a `Contact` object you already have in memory, without a database round-trip:

```typescript
import { toVCard } from "@job-search/tracker";
import type { Contact } from "@job-search/tracker";

const contact: Contact = {
  /* ... */
};
const vcf = toVCard(contact);
```
