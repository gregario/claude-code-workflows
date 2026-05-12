# Format

Run prettier on all TypeScript files. Report how many files were changed.

```bash
npx prettier --write "src/**/*.ts" "tests/**/*.ts" --log-level warn 2>&1 | tail -5
```

Report the count of files modified. Exit 0 always (formatting is never a failure).
