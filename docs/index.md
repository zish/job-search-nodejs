---
layout: home

hero:
  name: "@job-search/tracker"
  text: "Job application tracking for Node.js"
  tagline: A database-agnostic TypeScript library with a structured activity ledger, vCard export, and flexible ID strategies.
  actions:
    - theme: brand
      text: Get Started
      link: /guide/getting-started
    - theme: alt
      text: API Reference
      link: /api/

features:
  - title: Database-agnostic
    details: Built on Knex.js. Works with PostgreSQL, MySQL, MariaDB, SQLite3, and MSSQL out of the box. Switch backends by changing one config value.
  - title: Structured activity ledger
    details: Every status change is recorded automatically as a system event. Append your own notes at any time. The ledger is immutable by design.
  - title: First-class entities
    details: Companies, employment agencies, job sources, contacts, and notes are all top-level entities with their own relationships — not afterthoughts stored in a blob field.
  - title: Flexible ID strategies
    details: Use database-native auto-increment, application-generated UUIDs, or sequential integers. Configured once in package.json.
  - title: vCard 3.0 export
    details: Export any contact as a standards-compliant vCard file, ready to import into Gmail, Apple Contacts, Outlook, and more.
  - title: Structured logging with Pino
    details: Bring your own Pino logger or let the library create one. Every insert, update, and delete is logged at the appropriate level.
---
