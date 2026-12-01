# Notice

## Origin

Nazar is a modified version of Umami (MIT, Copyright (c) 2022 Umami Software, Inc.).

The original copyright and permission notice is kept in [LICENSE](./LICENSE), alongside the
copyright line for Nazar's own changes (Copyright (c) 2026 Abhishek Kansariwala). Nazar is not
affiliated with or endorsed by Umami Software, Inc.

### Vendored component kit

`packages/ui` (published inside this repository as `@nazar/ui`) is a prebuilt copy of the
`@umami/react-zen` component library, version 0.255.0 (MIT, Copyright (c) Umami Software, Inc.).
It is vendored so that Nazar does not depend on a package published under another product's name
and so that the whole interface can be restyled from this repository. Nazar restyles it through
CSS custom properties; the compiled JavaScript is unmodified.

## Third-party assets added by Nazar

| Asset | Where it is used | Licence |
| --- | --- | --- |
| [Geist](https://github.com/vercel/geist-font) and Geist Mono typefaces, via the `geist` npm package (self-hosted, no font CDN) | All interface text and code snippets | SIL Open Font License 1.1, Copyright (c) 2023 Vercel, in collaboration with basement.studio |
| [Lucide](https://lucide.dev) icons, via `lucide-react` | Every icon in the interface (navigation, cards, buttons) | ISC License, Copyright (c) Lucide Contributors; portions MIT, Copyright (c) Cole Bemis (Feather) |

## Original artwork

The Nazar logo, favicons, app icons, Open Graph image and the illustration set
(`src/components/illustrations`: empty states, login, onboarding and 404) are original works made
for Nazar and are released under the same MIT licence as the rest of the repository. No stock or
third-party illustration sets are used.
