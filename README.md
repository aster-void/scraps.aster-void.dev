# scraps.aster-void.dev

https://scraps.aster-void.dev — one-off portable HTML scraps made by agents.

## Adding a scrap

Create `scraps/<slug>/` with:

- `index.html` — the portable HTML file
- `screenshot.png` — screenshot for the index card
- `meta.json` — `{"title": "...", "description": "...", "date": "YYYY-MM-DD"}`

Run `node scripts/check.ts` before committing. Then commit and push to `main`; Cloudflare Workers Builds automatically builds and deploys the site.

The index page reads `scraps/*/meta.json` at build time. Each scrap is served at `https://scraps.aster-void.dev/<slug>/`.

## Development

```sh
pnpm install
pnpm dev
pnpm build
pnpm check
pnpm check:svelte
pnpm deploy
```
