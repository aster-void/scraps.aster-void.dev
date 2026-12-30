# scraps.aster-void.dev

One-off portable HTML scraps. A scrap is a self-contained single HTML file (assets inline or within its directory), plus a preview screenshot and metadata.

## Adding a scrap

1. Create `scraps/<slug>/` where `<slug>` matches `[a-z0-9][a-z0-9-]*`.
2. Put exactly these files in it:
   - `index.html`: the scrap itself, self-contained
   - `screenshot.png`: PNG screenshot of the scrap
   - `meta.json`: `{"title": "...", "description": "...", "date": "YYYY-MM-DD"}` with no extra keys
3. Run `node scripts/check.ts` before committing. It validates the directory structure, PNG signature, and metadata without installing dependencies or running a build. If it reports errors, fix them instead of bypassing the check.
4. Commit and push to `main`. Cloudflare Workers builds and deploys on push.

Do not edit `src/routes/+page.svelte` to list scraps; the index is generated from `scraps/*/meta.json` at build time. Do not add extra files to `scraps/<slug>/`; the check rejects them.

## Development

```sh
pnpm install
pnpm dev          # local preview
pnpm build        # static build to build/
pnpm check        # same check as agents run (wraps scripts/check.ts)
pnpm check:svelte # Svelte/TypeScript checks for code changes
pnpm deploy       # build and deploy to Cloudflare
```
