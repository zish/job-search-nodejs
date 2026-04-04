import express, { type Express } from 'express';
import pino, { type Logger } from 'pino';
import type { JobTracker, JobTrackerConfig } from '@job-search/tracker';
import { JobTracker as Tracker } from '@job-search/tracker';
import { createRouter } from './routes/index.js';
import { createErrorHandler } from './middleware/error.js';

export { ApiError } from './middleware/error.js';
export * from './schemas/index.js';

// ── Router factory ────────────────────────────────────────────────────────────

export interface ApiRouterConfig {
  tracker: JobTracker;
  logger?: Logger;
}

/**
 * Returns an Express Router with all REST routes mounted and an error handler
 * attached. Mount it wherever you like:
 *
 *   app.use('/api', createApiRouter({ tracker }));
 */
export function createApiRouter(config: ApiRouterConfig): ReturnType<typeof express.Router> {
  const logger = config.logger ?? pino({ name: '@job-search/api' });
  const router = createRouter(config.tracker);
  router.use(createErrorHandler(logger));
  return router;
}

// ── Standalone server factory ─────────────────────────────────────────────────

export interface ApiServerConfig {
  /** A fully-constructed and initialised JobTracker instance. */
  tracker: JobTracker;
  /** Port to listen on. Defaults to 3000 or the PORT environment variable. */
  port?: number;
  /** Optional Pino logger. Defaults to a logger named '@job-search/api'. */
  logger?: Logger;
}

export interface ApiServer {
  /** The underlying Express application — useful for attaching extra middleware. */
  readonly app: Express;
  /** Start listening. Resolves once the server is ready. */
  start(): Promise<void>;
  /** Gracefully stop listening. */
  stop(): Promise<void>;
}

/**
 * Creates a standalone Express server that serves the REST API on /api.
 * The caller is responsible for constructing and initialising the tracker
 * before passing it in.
 *
 * @example
 * const tracker = new JobTracker({ knex: { ... } });
 * await tracker.initialize();
 * const server = createApiServer({ tracker });
 * await server.start();
 */
export function createApiServer(config: ApiServerConfig): ApiServer {
  const logger = config.logger ?? pino({ name: '@job-search/api' });
  const port = config.port ?? parseInt(process.env.PORT ?? '3000', 10);

  const app = express();
  app.use(express.json());
  app.use('/api', createApiRouter({ tracker: config.tracker, logger }));

  let httpServer: ReturnType<Express['listen']> | undefined;

  return {
    app,
    start(): Promise<void> {
      return new Promise((resolve) => {
        httpServer = app.listen(port, () => {
          logger.info({ port }, '@job-search/api server listening');
          resolve();
        });
      });
    },
    stop(): Promise<void> {
      return new Promise((resolve, reject) => {
        if (!httpServer) return resolve();
        httpServer.close((err) => (err ? reject(err) : resolve()));
      });
    },
  };
}
