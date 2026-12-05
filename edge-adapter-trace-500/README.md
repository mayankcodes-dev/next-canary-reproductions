# Edge Adapter `TRACE` 500 Reproduction

```bash
npm install
npm run build
npm run start
```

In another terminal:

```bash
node repro.mjs
```

- `TRACE /api/node` returns `405 Method Not Allowed`.
- `TRACE /api/edge` throws `TypeError: 'TRACE' HTTP method is unsupported.` in `packages/next/src/server/web/adapter.ts` (`new NextRequestHint`) and returns `500`.
