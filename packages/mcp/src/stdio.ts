import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { NazarClient, type NazarClientOptions } from '@nazar/api-client';
import { type McpLogger, stderrLogger } from './lib/logger';
import { createNazarMcpServer } from './server';

export interface StdioEnvironment {
  NAZAR_URL?: string;
  NAZAR_API_URL?: string;
  NAZAR_API_TOKEN?: string;
  NAZAR_API_KEY?: string;
  [key: string]: string | undefined;
}

function trimSlashes(value: string) {
  return value.replace(/\/+$/, '');
}

/**
 * Resolves client options from environment variables:
 *
 * - `NAZAR_API_URL` — full API base URL (e.g. `http://localhost:3000/api`, `https://example.com/api`).
 * - `NAZAR_URL` — self-hosted instance URL; `/api` is appended automatically.
 * - `NAZAR_API_TOKEN` — bearer token (login token or self-hosted API key).
 * - `NAZAR_API_KEY` — Nazar Cloud API key.
 */
export function resolveClientOptions(env: StdioEnvironment = process.env): NazarClientOptions {
  const apiUrl = env.NAZAR_API_URL?.trim();
  const instanceUrl = env.NAZAR_URL?.trim();
  const token = env.NAZAR_API_TOKEN?.trim();
  const apiKey = env.NAZAR_API_KEY?.trim();

  if (!token && !apiKey) {
    throw new Error(
      'Missing credentials. Set NAZAR_API_TOKEN (self-hosted API key or login token) or NAZAR_API_KEY (Nazar Cloud).',
    );
  }

  let baseUrl: string | undefined;

  if (apiUrl) {
    baseUrl = trimSlashes(apiUrl);
  } else if (instanceUrl) {
    const trimmed = trimSlashes(instanceUrl);
    baseUrl = /\/api$/.test(trimmed) ? trimmed : `${trimmed}/api`;
  }

  return { baseUrl, token, apiKey };
}

export interface ServeStdioOptions {
  env?: StdioEnvironment;
  logger?: McpLogger;
}

/** Serves the Nazar MCP server over stdio for local agents (Claude Desktop, Cursor, …). */
export function serveNazarStdio(options: ServeStdioOptions = {}) {
  const client = new NazarClient(resolveClientOptions(options.env));
  const logger = options.logger ?? stderrLogger;

  return serveStdio(() => createNazarMcpServer({ client, logger }));
}
