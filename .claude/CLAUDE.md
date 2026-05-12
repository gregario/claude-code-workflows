# Team Standards (Project-Level)

This file defines team coding standards. It lives at `.claude/CLAUDE.md` and applies to everyone on the team. Personal preferences (editor themes, aliases) belong in `~/.claude/CLAUDE.md` — never here.

## Coding Style

- No `any` type. Use `unknown` for truly unknown types, or define a proper interface.
- Prefer `const` over `let`. Never use `var`.
- Maximum function length: 50 lines. Extract helper functions beyond this.
- Maximum cyclomatic complexity: 10. Refactor if exceeded.
- Explicit return types on all exported functions.
- No default exports. Use named exports for grep-ability.

## Error Handling

- Never swallow errors silently. Always log with structured context.
- Async functions must have try/catch or propagate with meaningful context.
- Return structured error objects: `{ error: string, code: string, context: Record<string, unknown> }`.
- Never throw raw strings. Always throw Error instances or custom error classes.

## Tool Usage

- Use `Read` to examine files (never `Bash("cat ...")`).
- Use `Edit` for targeted changes to existing files (never `Write` on existing files).
- Use `Write` only for creating new files that don't exist yet.
- Use `Grep` to search file contents (never `Bash("grep ...")`).
- Use `Glob` to find files by pattern (never `Bash("find ...")`).

## Review Requirements

- All PRs require at least one review before merge.
- Reviews must use a separate session from generation (AP-7).
- Coverage must meet thresholds: 80% line coverage minimum.
- No critical linting errors allowed in merged code.

## Deployment Rules

- No direct pushes to main. All changes via PR.
- CI must pass before merge (tests + lint + typecheck).
- Semantic commit messages: feat:, fix:, refactor:, docs:, test:, chore:.

## Plan Mode Guidance

Use plan mode when:
- Change touches 3+ files
- Architectural decision with multiple valid approaches
- Migration or refactoring with unclear scope
- New feature with design choices to make

Use direct execution when:
- Single-file fix with obvious solution
- Adding a test for existing behavior
- Fixing a typo or formatting issue
- Updating a dependency version

@import rules/typescript.md
@import rules/testing.md
@import rules/security.md
