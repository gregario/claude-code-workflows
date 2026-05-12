# Security Rules

## Secrets
- No hardcoded credentials, API keys, or tokens in source code.
- Use environment variables for all secrets.
- Never log secrets (even in debug mode).
- Never include secrets in error messages or responses.

## Input Validation
- Validate ALL external input at system boundaries (API endpoints, CLI args, file parsing).
- Use a validation library (zod, joi) — never hand-roll validation for complex schemas.
- Reject invalid input early — before it reaches business logic.
- Sanitize strings that will be used in SQL, HTML, or shell commands.

## SQL
- Always use parameterized queries. Never string concatenation.
- `pool.query("SELECT * FROM users WHERE id = $1", [id])` — correct.
- `pool.query("SELECT * FROM users WHERE id = '" + id + "'")` — never.

## Authentication
- Verify tokens on every protected endpoint (no implicit trust).
- Use constant-time comparison for secrets and tokens.
- Set short expiry on tokens. Refresh tokens should be rotatable.
- Never expose internal IDs in error messages.

## Dependencies
- Audit dependencies before adding (`npm audit`).
- Pin major versions in package.json.
- No dependencies with known critical CVEs.
