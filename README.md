# Async Apprentice

A static Markdown blog built with Astro. Posts live in `content/blog/`; a post at `content/blog/<slug>/index.md` is published at `/<slug>/`. Each post has a title, date, and description in its frontmatter.

## Development

Use Node.js 22.23.4 or newer and Corepack.

- `corepack yarn install --immutable` installs the locked dependencies.
- `corepack yarn dev` starts Astro at http://localhost:4321.
- `corepack yarn check` checks Astro and TypeScript sources.
- `corepack yarn test` builds the site and checks the pages, metadata, RSS, and images.

## Deployment

GitHub Actions publishes [leskaa.github.io/blog/](https://leskaa.github.io/blog/) on every push to `main`. The workflow type-checks the source, builds and tests the site with `SITE_URL=https://leskaa.github.io/blog/`, then deploys `dist/` to GitHub Pages. You can also rerun the workflow from the Actions tab.

For a different static host, set `SITE_URL` to the full public URL, including any path prefix, and run `corepack yarn build`. Run `corepack yarn preview` to inspect the built output locally.
