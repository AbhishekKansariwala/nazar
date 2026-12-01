#!/usr/bin/env node
import { serveNazarStdio } from './stdio';

try {
  serveNazarStdio();
} catch (error) {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exit(1);
}
