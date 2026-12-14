# Async Apprentice

A static Markdown blog built with Astro. Posts live in `content/blog/`; a post at `content/blog/<slug>/index.md` is published at `/<slug>/`. Each post has a title, date, and description in its frontmatter.

## Development

Use Node.js 22.23.4 or newer and Corepack.

- `corepack yarn install --immutable` installs the locked dependencies.
- `corepack yarn dev` starts Astro at http://localhost:4321.
- `corepack yarn check` checks Astro and TypeScript sources.
- `corepack yarn test` builds the site and checks the pages, metadata, RSS, and images.

## Deployment

Set `SITE_URL` to the public site's absolute origin and run `corepack yarn build`. Publish `dist/` on a static host, using `404.html` for unknown URLs. No server adapter is needed. Without `SITE_URL`, RSS links use the local preview origin; do not deploy that build publicly. Run `corepack yarn preview` to inspect the built output locally.
