# `middleware-to-proxy --dry` Mutates Filesystem Reproduction

```bash
npm install
npx --no-install @next/codemod middleware-to-proxy . --dry --force
```

Even though jscodeshift prints `Running in dry mode, no files will be written!`, `middleware.ts` is unlinked from disk and `proxy.ts` is created.
