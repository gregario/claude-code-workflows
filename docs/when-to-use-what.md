# When to Use What: Quick Reference

## Commands vs Skills

| Use a **Command** when... | Use a **Skill** when... |
|---|---|
| Single step, one tool call | Multi-step reasoning needed |
| No exploration required | Needs to explore the codebase first |
| No risk of context pollution | Could pollute the main session context |
| Result is pass/fail or a count | Result requires judgment and analysis |
| Anyone could do it the same way | Approach depends on what you find |

**Examples:**
- `/format` → command (just runs prettier)
- `/lint` → command (just runs eslint)
- `/review` → skill (needs to explore code, apply judgment, write analysis)
- `/refactor` → skill (needs to understand callers, plan changes)

## Plan Mode vs Direct Execution

| Use **Plan Mode** when... | Use **Direct Execution** when... |
|---|---|
| Change touches 3+ files | Single-file change |
| Multiple valid approaches exist | Obvious correct approach |
| Mistakes are expensive to undo | Easy to revert if wrong |
| Architectural decision involved | Mechanical transformation |
| Scope is unclear | Scope is well-defined |

**Examples:**
- "Add a field to a form" → direct (clear, single component)
- "Migrate from REST to GraphQL" → plan (multiple files, design choices)
- "Fix the typo in the error message" → direct (obvious)
- "Add authentication to all API routes" → plan (affects many files, design needed)

## Configuration Level Guide

| Content | Where it goes | Why |
|---|---|---|
| "I prefer dark mode" | `~/.claude/CLAUDE.md` | Personal preference |
| "No `any` types" | `.claude/CLAUDE.md` | Team coding standard |
| "Use zod for validation" | `src/CLAUDE.md` | Source module pattern |
| "AAA test structure" | `tests/CLAUDE.md` | Test-specific rule |
| "Auth needs 100% coverage" | `.claude/rules/testing.md` | Topic-specific rule |
