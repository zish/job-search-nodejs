---
layout: doc
---

# Configuration

The `JobTracker` constructor accepts a single `JobTrackerConfig` object.

```typescript
interface JobTrackerConfig {
  knex: Knex.Config; // required — any valid Knex configuration
  idStrategy?: IdStrategy; // optional — overrides package.json setting
  logger?: Logger; // optional — bring your own Pino logger
}
```

## `knex`

**Required.** A standard [Knex configuration object](https://knexjs.org/guide/#configuration-options). The library imposes no constraints beyond what Knex itself requires.

::: code-group

```typescript [SQLite (file-based)]
const tracker = new JobTracker({
  knex: {
    client: "better-sqlite3",
    connection: { filename: "./job-search.db" },
    useNullAsDefault: true,
  },
});
```

```typescript [PostgreSQL]
const tracker = new JobTracker({
  knex: {
    client: "pg",
    connection: {
      host: "localhost",
      port: 5432,
      database: "job_search",
      user: "postgres",
      password: "postgres",
    },
    pool: { min: 2, max: 10 },
  },
});
```

```typescript [MySQL]
const tracker = new JobTracker({
  knex: {
    client: "mysql2",
    connection: {
      host: "localhost",
      port: 3306,
      database: "job_search",
      user: "root",
      password: "root",
    },
  },
});
```

:::

See [Database Backends](/advanced/database-backends) for a full list of supported clients and their install requirements.

## `idStrategy`

**Optional.** Controls how primary keys are generated for all entities. When omitted, the library reads from the `"job-tracker"` key in the nearest `package.json` up the directory tree. If no configuration is found, `db-native` is used.

```typescript
const tracker = new JobTracker({
  knex: {
    /* ... */
  },
  idStrategy: "uuid", // 'db-native' | 'uuid' | 'sequential'
});
```

| Value        | Description                                                |
| ------------ | ---------------------------------------------------------- |
| `db-native`  | Auto-increment integer managed by the database _(default)_ |
| `uuid`       | RFC 4122 v4 UUID generated in the application layer        |
| `sequential` | Integer sequence managed by the application layer          |

::: tip Configuring via `package.json`
Setting the strategy in code is useful for tests or multi-tenant setups. For normal applications, prefer the `package.json` approach so the setting travels with the project:

```json
// package.json
{
  "job-tracker": {
    "idStrategy": "uuid"
  }
}
```

The constructor option always takes precedence over `package.json`.
:::

See [ID Strategies](/advanced/id-strategies) for a detailed comparison and trade-offs.

## `logger`

**Optional.** A [Pino](https://getpino.io) `Logger` instance. When not provided, the library creates one automatically with the name `"job-tracker"`.

```typescript
import pino from "pino";

const logger = pino({
  name: "my-app",
  level: "debug",
  transport: { target: "pino-pretty" },
});

const tracker = new JobTracker({
  knex: {
    /* ... */
  },
  logger,
});
```

The same logger instance is passed through to every service and repository, so all database-layer log events appear in a single unified stream alongside your application logs.

::: info Silencing library logs
To suppress all library output, pass a logger with `level: 'silent'`:

```typescript
const tracker = new JobTracker({
  knex: {
    /* ... */
  },
  logger: pino({ level: "silent" }),
});
```

:::

## Calling `initialize()`

After constructing a `JobTracker`, call `initialize()` before using any service. This creates all eight database tables if they do not already exist.

```typescript
await tracker.initialize();
```

The method is **idempotent** — it uses `hasTable` checks before each `CREATE TABLE`, so it is safe to call on every application startup without checking yourself.

## Tearing down

Call `destroy()` to close the Knex connection pool cleanly. This is important in short-lived scripts and tests.

```typescript
await tracker.destroy();
```
