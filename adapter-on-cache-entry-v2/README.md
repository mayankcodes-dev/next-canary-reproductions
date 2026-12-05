# `requestMeta.onCacheEntryV2` Missing on App Route Handlers and Pages Router

```bash
npm install
npm run build
npm run repro
```

Output shows `app/page` triggers cache callback (`APP_PAGE`), while `app/api/isr` (`APP_ROUTE`) and `pages/isr` (`PAGES`) log `called: []` (neither `onCacheEntryV2` nor `onCacheEntry` fires).
