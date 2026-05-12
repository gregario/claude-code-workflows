---
context: fork
allowed-tools: [Read, Grep, Glob]
argument-hint: "file or directory to review"
---

# Code Review

Review code for specific, measurable criteria. Runs in a forked context with read-only tools to prevent accidental modification and ensure the review is independent (AP-7: session isolation).

## Process

1. Read the target file(s) using the allowed tools (Read, Grep, Glob only).
2. Check against these exact criteria:

### Per-File Criteria
- Functions exceeding 50 lines (count brace-to-brace)
- Cyclomatic complexity above 10 (count if/else/switch/ternary/&&/|| decision points)
- `any` type usage (must be `unknown` or a proper interface)
- Missing explicit return types on exported functions
- Async functions without try/catch or error propagation
- Console.log/warn/error in non-test files
- Hardcoded strings matching credential patterns (key, secret, password, token)

### Cross-File Criteria (if reviewing a directory)
- Exported symbols never imported elsewhere (dead exports)
- Inconsistent error handling patterns between modules
- Circular import dependencies

3. Report findings as:
   - File:line — [severity] criterion violated — suggestion

Severity levels:
- CRITICAL: security issue or data loss risk
- WARNING: code quality issue that should be fixed
- INFO: style improvement, non-blocking

Do NOT flag anything outside the criteria above. Do NOT use vague language like "could be improved" without naming the specific criterion violated.
