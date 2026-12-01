import { describe, expect, test } from 'vitest';
import {
  getHtmlSnippet,
  getNextSnippet,
  getReactSnippet,
  getTrackerScriptUrl,
  getTrackingSnippets,
  SNIPPET_FRAMEWORKS,
} from './snippets';

const options = { scriptUrl: 'https://stats.example.com/script.js', websiteId: 'abc-123' };

describe('getTrackerScriptUrl', () => {
  test('defaults to script.js on the current origin', () => {
    expect(getTrackerScriptUrl({ origin: 'https://stats.example.com' })).toBe(
      'https://stats.example.com/script.js',
    );
  });

  test('applies a base path and trims slashes', () => {
    expect(
      getTrackerScriptUrl({
        origin: 'https://x.io/',
        basePath: '/analytics/',
        scriptName: '/t.js',
      }),
    ).toBe('https://x.io/analytics/t.js');
  });

  test('uses the first configured script name', () => {
    expect(getTrackerScriptUrl({ origin: 'https://x.io', scriptName: ' lens.js , other.js' })).toBe(
      'https://x.io/lens.js',
    );
  });

  test('passes through absolute script URLs', () => {
    expect(
      getTrackerScriptUrl({ origin: 'https://x.io', scriptName: 'https://cdn.x.io/a.js' }),
    ).toBe('https://cdn.x.io/a.js');
  });
});

describe('snippets', () => {
  test('HTML snippet is a deferred script tag with the website id', () => {
    expect(getHtmlSnippet(options)).toBe(
      '<script defer src="https://stats.example.com/script.js" data-website-id="abc-123"></script>',
    );
  });

  test('HTML snippet escapes attribute values', () => {
    expect(getHtmlSnippet({ scriptUrl: 'https://x.io/a.js?"x', websiteId: '<id>' })).toContain(
      'src="https://x.io/a.js?&quot;x" data-website-id="&lt;id>"',
    );
  });

  test('Next.js snippet uses next/script after hydration', () => {
    const code = getNextSnippet(options);
    expect(code).toContain("import Script from 'next/script';");
    expect(code).toContain('src="https://stats.example.com/script.js"');
    expect(code).toContain('data-website-id="abc-123"');
    expect(code).toContain('strategy="afterInteractive"');
  });

  test('React snippet injects the script once', () => {
    const code = getReactSnippet(options);
    expect(code).toContain("document.querySelector('script[data-nazar]')");
    expect(code).toContain('script.dataset.websiteId = "abc-123";');
    expect(code).toContain('script.src = "https://stats.example.com/script.js";');
  });

  test('returns one snippet per supported framework, in order', () => {
    const snippets = getTrackingSnippets(options);
    expect(snippets.map(s => s.framework)).toEqual(SNIPPET_FRAMEWORKS);
    for (const s of snippets) {
      expect(s.code).toContain('abc-123');
      expect(s.title.length).toBeGreaterThan(0);
    }
  });
});
