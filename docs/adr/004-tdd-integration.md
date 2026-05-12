# ADR-004: TDD as a Skill with Explicit Criteria

## Status
Accepted

## Context
TDD (test-driven development) works well with AI agents — the test provides a concrete, machine-verifiable acceptance criterion. But TDD only works if the criteria are explicit and measurable, not vague.

## Decision
Encode TDD as a skill (`/tdd`) with a strict cycle:
1. Write failing test with explicit expected values
2. Implement minimum code to pass (max 50 lines per function)
3. Verify: tests pass, coverage >= 80%, zero type errors, zero lint errors
4. Refine if complexity > 8 or function > 30 lines

Every step has a numeric gate. No step uses vague language like "should work" or "looks good."

## Certification Alignment
- **Domain**: D4 (Prompt Engineering & Structured Output)
- **Pattern applied**: Explicit, measurable iteration criteria (TDD pattern)
- **Anti-pattern avoided**: AP-8 — Vague instructions ("make it work")

## Consequences

### Positive
- Tests ARE the specification — unambiguous pass/fail
- Forces small, focused implementations (50 line limit)
- Coverage tracked per-cycle (not just at the end)
- Refactoring step prevents complexity creep

### Negative
- Overhead for trivial functions (but discipline pays off for non-trivial ones)
- Requires test infrastructure to be working first

## Alternatives Considered

| Alternative | Why Rejected |
|---|---|
| "Write tests after" | Tests become afterthoughts, coverage is lower, design isn't test-driven |
| "Make it work, then test" | The implementation might be untestable by design |
| TDD without numeric gates | "Tests pass" is too vague — need coverage %, complexity thresholds |
