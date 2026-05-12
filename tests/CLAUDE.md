# Test Rules (Directory-Level)

These rules apply to all files under `tests/`. They define test-specific patterns separate from source code standards.

## Test Structure

- Arrange-Act-Assert in every test.
- Group tests by behavior, not by function: `describe("session expiry")` not `describe("validateToken")`.
- Each `describe` block tests one behavior or scenario.
- Each `it`/`test` makes one assertion (or closely related assertions).

## Naming Convention

- Files: `<module>.test.ts` (mirrors source structure).
- Describe blocks: state the context/scenario.
- Test names: state expected behavior with explicit values.
  - Good: `"returns 401 when token has expired"`
  - Bad: `"handles invalid tokens"` (too vague — which kind of invalid?)

## Mocking Boundaries

- Mock: HTTP clients, database connections, file system, time, external APIs.
- Never mock: internal modules, utility functions, type definitions.
- If you need to mock an internal module, the code has a coupling problem — refactor it.
- Use dependency injection patterns to make mocking natural (pass dependencies as params).

## Coverage Requirements

- Per-module minimum: 80% line coverage.
- Auth module: 100% coverage (security-critical path).
- New code: >= 90% coverage before merge.
- Track per-module, not just aggregate. 95% overall can hide 40% in a critical module.

## Forbidden in Tests

- No `any` type assertions to bypass type checking.
- No `@ts-ignore` or `@ts-expect-error` to silence real errors.
- No reliance on test execution order (tests must be independent).
- No shared mutable state between tests.
