# ADR-003: Plan Mode Triggers

## Status
Accepted

## Context
Plan mode adds overhead (a planning step before execution) but prevents costly mistakes on complex changes. We need clear triggers for when to use it.

## Decision
Use plan mode when ANY of these apply:
- Change touches 3+ files
- Multiple valid approaches exist (need to choose)
- Mistakes are expensive to undo (data migrations, API changes)
- Scope is unclear (need to discover before executing)

Use direct execution when ALL of these apply:
- Single-file change
- Obvious correct approach
- Easy to revert
- Clear, bounded scope

## Certification Alignment
- **Domain**: D3 (Claude Code Configuration & Workflows)
- **Pattern applied**: Plan mode for multi-file architectural changes, direct for simple fixes
- **Key principle**: Complex tasks benefit from thinking before doing

## Consequences

### Positive
- Prevents "start coding, realize it's wrong, undo everything" cycles
- Makes architectural decisions explicit and reviewable
- Catches scope creep before it happens

### Negative
- Adds a step for changes that feel simple but technically meet the criteria
- Some developers prefer "just do it" even for complex changes

## Alternatives Considered

| Alternative | Why Rejected |
|---|---|
| Always plan mode | Too slow for simple fixes (typos, format changes) |
| Never plan mode | Risks costly mistakes on multi-file changes |
| Let developer decide | Inconsistent — plan mode is for when you don't realize you need it |
