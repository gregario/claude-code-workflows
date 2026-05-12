# Typecheck

Run TypeScript compiler in check mode. Report error count.

```bash
npx tsc --noEmit 2>&1
```

Report:
- Number of type errors found
- Exit 0 if zero errors, exit 1 if any errors.
- Do not attempt to fix errors — just report them.
