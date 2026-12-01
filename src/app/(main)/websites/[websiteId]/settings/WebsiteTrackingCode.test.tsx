import { expect, test } from 'vitest';
import { render, screen, waitFor } from '@/test/render';
import { WebsiteTrackingCode } from './WebsiteTrackingCode';

test('offers HTML, Next.js and React snippets for the website', async () => {
  const { user } = render(
    <WebsiteTrackingCode websiteId="site-123" hostUrl="https://stats.example.com" />,
  );

  expect(screen.getByRole('tab', { name: 'HTML' })).toBeInTheDocument();
  expect(screen.getByRole('tab', { name: 'Next.js' })).toBeInTheDocument();
  expect(screen.getByRole('tab', { name: 'React' })).toBeInTheDocument();

  expect(screen.getByTestId('snippet-html')).toHaveTextContent(
    '<script defer src="https://stats.example.com/script.js" data-website-id="site-123"></script>',
  );

  await user.click(screen.getByRole('tab', { name: 'Next.js' }));

  await waitFor(() =>
    expect(screen.getByTestId('snippet-nextjs')).toHaveTextContent(
      "import Script from 'next/script';",
    ),
  );
});

test('copies the active snippet with one click and confirms it', async () => {
  const { user } = render(
    <WebsiteTrackingCode websiteId="site-123" hostUrl="https://stats.example.com" />,
  );

  await user.click(screen.getByRole('button', { name: 'Copy HTML' }));

  // user-event installs a clipboard stub, so read back what was written.
  expect(await navigator.clipboard.readText()).toBe(
    '<script defer src="https://stats.example.com/script.js" data-website-id="site-123"></script>',
  );
  expect(await screen.findByText('Copied')).toBeInTheDocument();
});
