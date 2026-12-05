# `create-next-app --javascript` Assumed Defaults Summary Reproduction

```bash
npm install
npm run repro
```

Or directly:

```bash
npx create-next-app@canary my-app-2 --javascript --tailwind --no-linter --skip-install
```

Prints `--ts TypeScript (use --js for JavaScript)` under `Using defaults for unprovided options:` even though `--javascript` was passed and `jsconfig.json` was generated.
