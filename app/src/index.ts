import express from 'express';
import path from 'path';
import pino from 'pino';
import { JobTracker } from '@job-search/tracker';
import { createApiRouter } from '@job-search/api';

const logger = pino({ name: 'job-search-app', transport: { target: 'pino-pretty' } });

const tracker = new JobTracker({
  knex: {
    client: 'better-sqlite3',
    connection: { filename: path.join(process.cwd(), 'job-search.db') },
    useNullAsDefault: true,
  },
  logger,
});

const app = express();
const PORT = parseInt(process.env.PORT ?? '3000', 10);

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Mount the REST API
app.use('/api', createApiRouter({ tracker, logger }));

// Catch-all: serve the SPA for any non-API route
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

async function main(): Promise<void> {
  await tracker.initialize();
  app.listen(PORT, () => {
    logger.info({ port: PORT }, 'job search app running');
  });
}

main().catch((err) => {
  logger.error(err, 'failed to start');
  process.exit(1);
});
