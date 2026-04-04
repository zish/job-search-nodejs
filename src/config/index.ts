import * as fs from 'fs';
import * as path from 'path';
import type { IdStrategy } from '../types/index.js';

const PACKAGE_JSON_KEY = 'job-tracker';

export function resolveIdStrategy(override?: IdStrategy): IdStrategy {
  if (override) return override;

  // Walk up from cwd to find consumer's package.json
  let dir = process.cwd();
  for (let i = 0; i < 10; i++) {
    const pkgPath = path.join(dir, 'package.json');
    if (fs.existsSync(pkgPath)) {
      try {
        const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8')) as Record<string, unknown>;
        const cfg = pkg[PACKAGE_JSON_KEY] as Record<string, unknown> | undefined;
        if (cfg?.idStrategy) {
          const s = cfg.idStrategy as string;
          if (s === 'db-native' || s === 'uuid' || s === 'sequential') return s;
        }
      } catch {
        // ignore parse errors
      }
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }

  return 'db-native';
}
