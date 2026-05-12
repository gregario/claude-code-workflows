# Source Code Rules (Directory-Level)

These rules apply to all files under `src/`. They are module-specific patterns that don't belong in team-wide standards.

## API Patterns

- Every endpoint must validate input before processing (use zod schemas).
- Response format: `{ data: T }` for success, `{ error: string, code: string }` for failure.
- Status codes: 200 (success), 201 (created), 400 (validation), 401 (auth), 403 (forbidden), 404 (not found), 500 (server error).
- No business logic in route handlers — delegate to service functions.

## Error Handling

- Wrap async route handlers with error-catching middleware.
- Log errors with context: `{ error, userId, endpoint, requestId }`.
- Never expose stack traces in API responses.
- Distinguish client errors (4xx) from server errors (5xx) in logging.

## Module Structure

- One exported function per file for small utilities.
- Group related functions in a directory with an `index.ts` barrel.
- Keep modules focused: auth/ handles auth, api/ handles routing.
- No cross-cutting imports between feature modules (use shared/ for common code).

## Import Ordering

1. Node.js built-ins (`import { readFile } from 'fs/promises'`)
2. External packages (`import express from 'express'`)
3. Internal shared modules (`import { logger } from '../shared/logger'`)
4. Relative imports (`import { validate } from './validation'`)
