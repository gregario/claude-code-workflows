# Testing Rules

## Structure
- Arrange-Act-Assert pattern in every test.
- One assertion per test (or closely related assertions for the same behavior).
- Test file naming: `<module>.test.ts` alongside or in `tests/` directory.

## Coverage
- Minimum 80% line coverage overall.
- Per-module tracking (not just aggregate — aggregate masks per-module gaps).
- New code must have >= 90% coverage.
- Critical paths (auth, payments, data mutation) must have 100% coverage.

## Naming
- Describe behavior, not implementation: "returns 401 when token is expired" not "calls validateToken".
- Use explicit values: `expect(result).toBe(42)` not `expect(result).toBeTruthy()`.

## Mocking
- Mock external services (HTTP, databases, file systems).
- Never mock internal modules — if you need to mock internal code, the design needs refactoring.
- Use dependency injection over module mocking where possible.
- Reset mocks between tests (`beforeEach(() => jest.resetAllMocks())`).

## Edge Cases
- Every function with conditional logic needs at least one edge case test.
- Test error paths, not just happy paths.
- Test boundary values (0, empty string, null, max int, array bounds).
