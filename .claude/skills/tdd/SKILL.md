---
context: fork
allowed-tools: [Read, Write, Edit, Bash, Grep, Glob]
argument-hint: "feature or function to implement via TDD"
---

# TDD Iteration

Test-driven development cycle. Write a failing test first, then implement the minimum code to pass, then verify and refine. Every step has explicit, measurable criteria.

## The Cycle

### Step 1: Write Failing Test

Write a test that:
- Names the specific behavior being tested (not "should work")
- Uses Arrange-Act-Assert pattern
- Has explicit expected values (not "should be truthy")
- Covers at least one edge case alongside the happy path

Run: `npx jest --testPathPattern <test_file> --no-coverage`
Expected: test FAILS (red). If it passes, the test is not testing new behavior.

### Step 2: Implement Minimum Code

Write the minimum implementation to make the test pass:
- No premature optimization
- No extra features beyond what the test requires
- Maximum function length: 50 lines
- No `any` types

Run: `npx jest --testPathPattern <test_file> --no-coverage`
Expected: test PASSES (green).

### Step 3: Verify

Run the full verification suite:
```bash
npx jest --coverage --coverageReporters=text-summary
npx tsc --noEmit
npx eslint src/ --quiet
```

All three must pass. Specifically:
- Line coverage >= 80%
- Zero type errors
- Zero lint errors

### Step 4: Refine (if needed)

If any function exceeds 30 lines or cyclomatic complexity > 8:
- Extract helper functions
- Simplify conditional logic
- Re-run Step 3 to confirm refinement didn't break anything

## Completion

Report after each cycle:
- Test name and what it verifies
- Lines of implementation added
- Coverage delta (before → after)
- Complexity assessment (pass/refine needed)

Repeat the cycle for each behavior unit until the feature is complete.
