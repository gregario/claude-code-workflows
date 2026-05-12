# Lint

Run eslint on all source files. Report error and warning counts separately.

```bash
npx eslint "src/**/*.ts" --format compact 2>&1
```

Report:
- Number of errors (must be 0 to pass)
- Number of warnings (informational)
- Exit 1 if any errors exist, exit 0 if only warnings or clean.
