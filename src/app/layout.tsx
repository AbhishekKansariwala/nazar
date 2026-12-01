import { FlagValues as FlagValuesScript } from 'flags/react';
import { GeistMono } from 'geist/font/mono';
import { GeistSans } from 'geist/font/sans';
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { getConfig } from '@/lib/config';
import { getFlagValues } from '@/lib/flags';
import { getBaseUrl } from '@/lib/get-base-url';
import { Providers } from './Providers';
import '@nazar/ui/styles.full.css';
import './global.css';

const DESCRIPTION = 'See your traffic clearly, without spying on your visitors.';

export default async function ({ children }) {
  if (process.env.DISABLE_UI) {
    return (
      <html>
        <body></body>
      </html>
    );
  }

  // Force request-time rendering so config reflects runtime env, not build-time env.
  await connection();

  const config = getConfig();
  const flags = await getFlagValues();

  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" crossOrigin="use-credentials" />
        <link rel="icon" type="image/svg+xml" href="/logo.svg" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#0ea5a4" />
        <meta name="msapplication-TileColor" content="#0b1020" />
        <meta name="theme-color" content="#f7f8fc" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#0b1020" media="(prefers-color-scheme: dark)" />
        <meta name="robots" content="noindex,nofollow" />
      </head>
      <body>
        <Suspense>
          <Providers config={config} flags={flags}>
            {children}
          </Providers>
        </Suspense>
        <FlagValuesScript values={flags} />
      </body>
    </html>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const headerStore = await headers();

  return {
    metadataBase: getBaseUrl(headerStore),
    title: {
      template: '%s | Nazar',
      default: 'Nazar',
    },
    description: DESCRIPTION,
    applicationName: 'Nazar',
    openGraph: {
      type: 'website',
      siteName: 'Nazar',
      title: 'Nazar',
      description: DESCRIPTION,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Nazar' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Nazar',
      description: DESCRIPTION,
      images: ['/og-image.png'],
    },
  };
}
