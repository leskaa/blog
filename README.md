# Async Apprentice

A static Markdown blog built with Astro. Posts live in `content/blog/`; a post at `content/blog/<slug>/index.md` is published at `/<slug>/`. Each post has a title, date, and description in its frontmatter.

## Development

Use Node.js 22.23.4 or newer and Corepack.

- `corepack yarn install --immutable` installs the locked dependencies.
- `corepack yarn dev` starts Astro at http://localhost:4321.
- `corepack yarn check` checks Astro and TypeScript sources.
- `corepack yarn test` builds the site and checks the pages, metadata, RSS, and images.

## Deployment

GitHub Pages serves this project at [leskaa.github.io/blog/](https://leskaa.github.io/blog/) from `gh-pages:/docs`. To publish an update, build from `master` with `SITE_URL=https://leskaa.github.io/blog/ corepack yarn test`, then replace the contents of `docs/` on `gh-pages` with the contents of `dist/`, including `.nojekyll`. Commit and push the `gh-pages` branch to publish it.

For a different static host, set `SITE_URL` to the full public URL, including any path prefix, and run `corepack yarn build`. Run `corepack yarn preview` to inspect the built output locally.
