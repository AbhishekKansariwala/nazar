import { describe, expect, test } from 'vitest';
import { resolveClientOptions } from './stdio';

describe('resolveClientOptions', () => {
  test('appends /api to a self-hosted instance URL', () => {
    expect(
      resolveClientOptions({ NAZAR_URL: 'https://analytics.example.com/', NAZAR_API_TOKEN: 't' }),
    ).toEqual({ baseUrl: 'https://analytics.example.com/api', token: 't', apiKey: undefined });
  });

  test('uses NAZAR_API_URL verbatim', () => {
    expect(
      resolveClientOptions({ NAZAR_API_URL: 'http://localhost:3000/api', NAZAR_API_KEY: 'k' }),
    ).toEqual({ baseUrl: 'http://localhost:3000/api', token: undefined, apiKey: 'k' });
  });

  test('defaults to Cloud when only an API key is provided', () => {
    expect(resolveClientOptions({ NAZAR_API_KEY: 'k' }).baseUrl).toBeUndefined();
  });

  test('requires credentials', () => {
    expect(() => resolveClientOptions({})).toThrow(/NAZAR_API_TOKEN/);
  });
});
