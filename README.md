<p align="center">
  <img src="./public/logo.svg" alt="Nazar logo" width="96" height="96">
</p>

<h1 align="center">Nazar</h1>

<p align="center">
  <b>See your traffic clearly, without spying on your visitors.</b>
</p>

<p align="center">
  Nazar (Hindi: <i>नज़र</i>, "sight" or "gaze") is a self-hosted, privacy-first web analytics platform.
  No cookies, no fingerprinting, no third parties: just clear numbers about the people who visit your site.
</p>

<p align="center">
  <a href="https://github.com/AbhishekKansariwala/nazar/blob/nazar/LICENSE"><img src="https://img.shields.io/badge/license-MIT-0EA5A4" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/self--hosted-yes-7C3AED" alt="Self-hosted" />
  <img src="https://img.shields.io/badge/cookies-none-1B1B3A" alt="No cookies" />
</p>

---

## What you get

- **Clear dashboards**: visitors, visits, views, bounce rate and visit duration, laid out as a bento grid that reads well in light or dark mode.
- **Insights card**: a plain-language summary of what changed over the last 7 days compared with the 7 days before it. Computed on your server from your own numbers; no AI service, no external calls.
- **Copy-paste onboarding**: after adding a website, Nazar shows ready-made tracking snippets for plain HTML, Next.js and React, each with a one-click copy button.
- **Reports**: funnels, journeys, retention, goals, UTM, attribution, revenue, breakdowns, sessions, replays, heatmaps and error tracking.
- **Teams, boards, links and pixels**, plus a public share page for any website.
- **No phone-home**: Nazar has no telemetry and no update checks.

## Requirements

- Node.js 22 LTS (20.19 or newer)
- PostgreSQL 12.14 or newer
- pnpm (the version pinned in `package.json` under `engines`)

## Install from source

```bash
git clone https://github.com/AbhishekKansariwala/nazar.git
cd nazar
pnpm install
```

Create an `.env` file:

```bash
DATABASE_URL=postgresql://username:password@localhost:5432/nazar
APP_SECRET=random-string   # generate with: openssl rand -hex 32
```

Build and start:

```bash
pnpm run build
pnpm run start
```

The first build creates the database tables and a login user **admin** with password **nazar**. Nazar asks you to change that password the first time you sign in.

The app listens on `http://localhost:3000`. Put it behind a reverse proxy, or start it with `pnpm run start:env` to use the `HOSTNAME` and `PORT` from `.env`.

## Install with Docker

Build the image from this repository:

```bash
docker build -t nazar .
```

Or run Nazar with a PostgreSQL database using Docker Compose:

```bash
APP_SECRET=$(openssl rand -hex 32) docker compose up -d
```

## Add the tracker to your site

In Nazar, open **Websites → Add website**. Once the site is saved you get a snippet for your stack. The plain HTML version looks like this:

```html
<script defer src="https://your-nazar-host/script.js" data-website-id="YOUR-WEBSITE-ID"></script>
```

Custom events can be sent from code with `window.nazar.track('signup')`, or declaratively with `data-nazar-event="signup"` on any element.

## Updating

```bash
git pull
pnpm install
pnpm build
```

## Environment variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string (required) |
| `APP_SECRET` | Secret used to sign tokens (required) |
| `TRACKER_SCRIPT_NAME` | Serve the tracker under one or more custom names |
| `NAZAR_SELF_TRACK` | Website ID to track Nazar's own UI with |
| `NAZAR_SELF_RECORD` | Website ID to record Nazar's own UI sessions with |
| `FAVICON_URL` | Where website favicons are loaded from (defaults to DuckDuckGo's icon service; point it at your own mirror to avoid that request) |
| `NEXT_TELEMETRY_DISABLED=1` | Recommended when building from source, so the Next.js build tool does not send its own usage data (the Docker image already sets it) |

## Contributing

Issues and pull requests are welcome at [github.com/AbhishekKansariwala/nazar](https://github.com/AbhishekKansariwala/nazar). See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

MIT. See [LICENSE](./LICENSE).

Nazar is a modified version of Umami; see [NOTICE.md](./NOTICE.md) for attribution and third-party licenses.
