# `@next/next/no-img-element` Ungrouped Alternation Regex Reproduction

```bash
npm install
npm run lint
```

On POSIX (and whenever `isAppDir` matches), `@next/next/no-img-element` fires only on `app/page.tsx` and silently skips `app/components/twitter-image-card.tsx`, `app/components/favicon.tsx`, and `app/opengraph-image-helper.tsx` because `/\/opengraph-image|twitter-image|icon\.\w+$/` is missing `(?:...)` grouping.
