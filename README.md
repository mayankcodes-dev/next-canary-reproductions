# Next.js Canary Bug Reproductions

Minimal, isolated reproductions verified against `next@16.6.0-canary.4`.

- [`edge-adapter-trace-500`](./edge-adapter-trace-500): Edge `adapter()` throws uncaught `TypeError` on Fetch-forbidden methods (`TRACE`), returning HTTP 500 instead of 405.
- [`middleware-to-proxy-dry-run`](./middleware-to-proxy-dry-run): `@next/codemod middleware-to-proxy --dry` writes `proxy.ts` and unlinks `middleware.ts` during a dry run.
- [`cna-negated-flag-before-dir`](./cna-negated-flag-before-dir): `create-next-app` ignores `[directory]` when a `--no-*` flag appears before it.
- [`cna-long-alias-summary`](./cna-long-alias-summary): `create-next-app --javascript` prints `--ts TypeScript` under "Using defaults for unprovided options".
- [`eslint-no-img-element-regex`](./eslint-no-img-element-regex): `@next/next/no-img-element` ungrouped alternation regex skips non-metadata App Router files.
- [`adapter-on-cache-entry-v2`](./adapter-on-cache-entry-v2): `requestMeta.onCacheEntryV2` is not called for App Route Handlers or Pages Router ISR entries.
