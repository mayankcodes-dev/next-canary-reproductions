# `create-next-app` Negated Flag Before `[directory]` Reproduction

```bash
npm install
npm run repro
```

Or directly:

```bash
npx create-next-app@canary --ts --tailwind --no-linter my-app-1 --skip-install
```

`my-app-1` is ignored (`my-app-1 exists: false`), and `create-next-app` prompts `What is your project named?` and scaffolds `my-app` instead.
