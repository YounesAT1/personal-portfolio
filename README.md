# Younes Ait-Talb’s portfolio

A bilingual Next.js portfolio and MDX blog. English is the default for each public URL. The language switcher changes the text in the browser and remembers the selection.

## Local development

Use the Node.js and pnpm versions specified in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Release checks

```sh
pnpm lint
pnpm typecheck
pnpm audit
pnpm build
pnpm start
```

The canonical origin is set in `src/data/me.ts`. Update it when changing the primary domain. The build generates the sitemap, robots file, and social preview images from the site configuration and content. Blog posts live in `content/`, with French translations under `content/fr/` using the same filenames. Treat MDX as trusted repository source because it can execute code during rendering.

<img width="902" height="1028" alt="Capture d&#39;écran 2026-05-09 121950" src="https://github.com/user-attachments/assets/eec721db-f763-4df9-a5aa-e34692d5cad6" />
