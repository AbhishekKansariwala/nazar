/**
 * Ready-to-paste tracking snippets for common setups. The tracker itself is the
 * same `script.js` in every case; only the way it is loaded differs.
 */

export type SnippetFramework = 'html' | 'nextjs' | 'react';

export const SNIPPET_FRAMEWORKS: SnippetFramework[] = ['html', 'nextjs', 'react'];

export interface SnippetOptions {
  scriptUrl: string;
  websiteId: string;
}

export interface Snippet {
  framework: SnippetFramework;
  /** Human-friendly name of the setup. */
  title: string;
  /** Where the code goes. */
  hint: string;
  /** Syntax used for display. */
  language: 'html' | 'tsx';
  code: string;
}

const escapeAttr = (value: string) =>
  String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function getHtmlSnippet({ scriptUrl, websiteId }: SnippetOptions) {
  return `<script defer src="${escapeAttr(scriptUrl)}" data-website-id="${escapeAttr(websiteId)}"></script>`;
}

export function getNextSnippet({ scriptUrl, websiteId }: SnippetOptions) {
  return [
    `// app/layout.tsx`,
    `import Script from 'next/script';`,
    ``,
    `export default function RootLayout({ children }: { children: React.ReactNode }) {`,
    `  return (`,
    `    <html lang="en">`,
    `      <body>`,
    `        {children}`,
    `        <Script`,
    `          src=${JSON.stringify(scriptUrl)}`,
    `          data-website-id=${JSON.stringify(websiteId)}`,
    `          strategy="afterInteractive"`,
    `        />`,
    `      </body>`,
    `    </html>`,
    `  );`,
    `}`,
  ].join('\n');
}

export function getReactSnippet({ scriptUrl, websiteId }: SnippetOptions) {
  return [
    `// src/NazarAnalytics.tsx — render once, e.g. in App.tsx`,
    `import { useEffect } from 'react';`,
    ``,
    `export function NazarAnalytics() {`,
    `  useEffect(() => {`,
    `    if (document.querySelector('script[data-nazar]')) return;`,
    `    const script = document.createElement('script');`,
    `    script.defer = true;`,
    `    script.src = ${JSON.stringify(scriptUrl)};`,
    `    script.dataset.websiteId = ${JSON.stringify(websiteId)};`,
    `    script.dataset.nazar = '';`,
    `    document.head.appendChild(script);`,
    `  }, []);`,
    ``,
    `  return null;`,
    `}`,
  ].join('\n');
}

export function getTrackingSnippets(options: SnippetOptions): Snippet[] {
  return [
    {
      framework: 'html',
      title: 'HTML',
      hint: '<head>',
      language: 'html',
      code: getHtmlSnippet(options),
    },
    {
      framework: 'nextjs',
      title: 'Next.js',
      hint: 'app/layout.tsx',
      language: 'tsx',
      code: getNextSnippet(options),
    },
    {
      framework: 'react',
      title: 'React',
      hint: 'App.tsx',
      language: 'tsx',
      code: getReactSnippet(options),
    },
  ];
}

/**
 * Resolves the public URL of the tracker script, honouring a custom script name
 * (which may itself be an absolute URL) and a base path.
 */
export function getTrackerScriptUrl({
  origin,
  basePath = '',
  scriptName,
}: {
  origin: string;
  basePath?: string;
  scriptName?: string | null;
}) {
  const name =
    scriptName
      ?.split(',')
      ?.map(n => n.trim())
      ?.find(Boolean) || 'script.js';

  if (/^https?:\/\//i.test(name)) {
    return name;
  }

  const base = `${origin.replace(/\/+$/, '')}${basePath ? `/${basePath.replace(/^\/+|\/+$/g, '')}` : ''}`;

  return `${base}/${name.replace(/^\/+/, '')}`;
}
