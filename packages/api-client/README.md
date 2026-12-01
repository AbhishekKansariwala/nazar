# @nazar/api-client

Typed TypeScript client for the [Nazar](https://github.com/AbhishekKansariwala/nazar) API. Every method is generated from
Nazar's OpenAPI contract (`public/openapi.json` in the main repository), so the client can never
drift from the server.

```bash
pnpm add @nazar/api-client
```

## Usage

```ts
import { NazarClient } from '@nazar/api-client';

// Nazar Cloud
const nazar = new NazarClient({ apiKey: process.env.NAZAR_API_KEY });

// Self-hosted
const nazar = new NazarClient({
  baseUrl: 'https://analytics.example.com/api',
  token: process.env.NAZAR_API_TOKEN, // API key (nazar_…) or login token
});

const websites = await nazar.listWebsites();

const stats = await nazar.getWebsiteStats({
  websiteId,
  startAt: Date.now() - 7 * 24 * 60 * 60 * 1000,
  endAt: Date.now(),
});

const pages = await nazar.getWebsiteMetrics({ websiteId, startAt, endAt, type: 'path', limit: 10 });
```

Every method takes **one object** that merges path parameters, query parameters and the request
body. Method names are the OpenAPI `operationId`s; hover in your editor for the parameter and
response types, or import `OperationInput<'getWebsiteStats'>` / `OperationOutput<'…'>`.

### Options

| Option    | Description                                                                                                 |
| --------- | ----------------------------------------------------------------------------------------------------------- |
| `baseUrl` | API root. Defaults to `http://localhost:3000/api`. Self-hosted: `https://your-nazar/api`.                    |
| `token`   | Bearer token: login token or self-hosted API key.                                      |
| `apiKey`  | Nazar Cloud API key (sent as `x-nazar-api-key`; also sent as a bearer token when `token` is not provided). |
| `headers` | Extra headers for every request.                                                                            |
| `fetch`   | Custom `fetch` (tests, other runtimes, in-process dispatch).                                                |
| `timeout` | Per-request timeout in milliseconds.                                                                        |

### Errors

Non-2xx responses throw `NazarApiError` with `status`, `code` (`unauthorized`, `forbidden`,
`not-found`, `bad-request`, …), `message` and the parsed `body`.

```ts
import { isNazarApiError } from '@nazar/api-client';

try {
  await nazar.getWebsite({ websiteId });
} catch (error) {
  if (isNazarApiError(error) && error.isNotFound) {
    // …
  }
}
```

### Escape hatch

`nazar.call('operationId', input)` invokes any operation by ID; `operations` exports the full
table of methods, paths and parameters.

## Regenerating

From the Nazar repository root:

```bash
pnpm generate:api      # public/openapi.json → packages/api-client/src/generated
pnpm check:api:client  # CI: fail if generated files are stale
```

See [MIGRATION.md](./MIGRATION.md) if you are upgrading from the previous hand-written client.
