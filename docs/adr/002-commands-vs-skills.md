# ADR-002: Commands for Simple, Skills for Complex

## Status
Accepted

## Context
Claude Code offers both commands (`.claude/commands/`) and skills (`.claude/skills/`). We need clear criteria for when to use which.

## Decision
- **Commands**: Single-step actions that don't need isolation. Run in current session. Quick, mechanical, pass/fail.
- **Skills**: Multi-step operations needing `context: fork` for isolation and `allowed-tools` for safety.

The boundary: if the operation needs to explore the codebase before acting, or could pollute the session with exploration noise, it's a skill.

## Certification Alignment
- **Domain**: D3 (Claude Code Configuration & Workflows)
- **Pattern applied**: Skills with context forking for complex operations
- **Anti-pattern avoided**: AP-14 — Using commands for complex tasks that need context isolation

## Consequences

### Positive
- Skills keep main session clean (exploration noise stays in fork)
- allowed-tools prevents accidental modifications during review
- Commands stay fast and predictable (one action, one result)

### Negative
- Skills have slightly higher overhead (forked context)
- Team needs to understand the distinction

## Alternatives Considered

| Alternative | Why Rejected |
|---|---|
| All commands | Complex operations pollute session context (AP-14) |
| All skills | Overkill for simple one-step actions (overhead) |
| No tooling (just prompts) | Loses reusability, consistency, and isolation |
