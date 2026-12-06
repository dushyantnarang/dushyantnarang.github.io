# Dushyant Narang, portfolio

Static single-page site. React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide. No backend and no server-side dependencies.

## Local

```bash
npm install
npm run dev
npm run build
npm run preview
```

`npm run build` writes the static site to `dist/`. `vite.config.ts` sets `base` to `./`, so asset paths work on a GitHub user site or a project site.

## GitHub Pages

Publish from a separate public repository. Do not deploy this folder from the Obsidian vault.

1. Create an empty public repository.
2. Copy this folder's source into it. Leave out `node_modules` and `dist`.
3. Add `.github/workflows/pages.yml` in that repository:

```yaml
name: Deploy portfolio
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - id: deployment
        uses: actions/deploy-pages@v4
```

4. In the repository settings, set Pages to GitHub Actions.
