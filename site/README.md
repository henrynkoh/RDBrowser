# Guide site

Next.js and TypeScript page for https://henrynkoh.github.io/RDBrowser/

```bash
npm install
npm run dev
```

Open http://127.0.0.1:3000

Publish the static files into `docs/` from the repo root:

```bash
cd site
NEXT_PUBLIC_BASE_PATH=/RDBrowser npm run build
node scripts/publish-docs.mjs
```
