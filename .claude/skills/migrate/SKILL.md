---
context: fork
allowed-tools: [Read, Write, Edit, Bash, Grep, Glob]
argument-hint: "migration description (e.g., 'express to hono')"
---

# Migrate

Migration skill for large-scale changes. Has access to all tools because migrations often need to run commands (install packages, run codemods). Always starts in plan mode.

## Process

1. **Enter plan mode**: Migrations always begin with a plan. Do NOT execute directly.
2. **Assess scope**:
   - Count files affected (Grep + Glob)
   - Identify breaking changes
   - List dependencies to add/remove
3. **Create migration plan** with phases:
   - Phase 1: Add new dependencies, create adapter layer
   - Phase 2: Migrate module by module (one commit per module)
   - Phase 3: Remove old dependencies, clean adapter layer
   - Phase 4: Verify (run tests, typecheck, lint)
4. **Execute phase by phase** (after plan approval):
   - Each phase ends with a verification step (tests pass, types check)
   - If verification fails, fix before proceeding to next phase
   - Each phase should be independently committable

## Success Criteria

- All tests pass after migration (zero regressions)
- Type checker reports zero errors
- No old imports/patterns remain (Grep confirms removal)
- Package.json has no unused dependencies

## When to STOP

- If scope exceeds 20 files: recommend splitting into multiple PRs
- If tests start failing and fix is non-obvious: pause and report status
- If migration requires data transformation: flag for human review
