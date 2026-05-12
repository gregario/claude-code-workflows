# ADR-001: Three-Level Configuration Hierarchy

## Status
Accepted

## Context
Claude Code supports multiple CLAUDE.md files at different levels. We need to decide what content belongs at each level and why.

## Decision
Three levels with clear audiences:
- **User-level** (`~/.claude/CLAUDE.md`): Personal preferences (editor, style, communication)
- **Project-level** (`.claude/CLAUDE.md`): Team standards (coding rules, review policy, deployment)
- **Directory-level** (`src/CLAUDE.md`, `tests/CLAUDE.md`): Module-specific patterns

More specific overrides more general. Directory > Project > User.

## Certification Alignment
- **Domain**: D3 (Claude Code Configuration & Workflows)
- **Pattern applied**: CLAUDE.md hierarchy with appropriate content at each layer
- **Anti-pattern avoided**: AP-18 — Personal preferences in project-level CLAUDE.md

## Consequences

### Positive
- Team members don't impose personal preferences on each other
- Module-specific rules live with the module they govern
- Clear ownership: project config is version-controlled, user config is private

### Negative
- Three places to look for rules (mitigated by @import making relationships explicit)

## Alternatives Considered

| Alternative | Why Rejected |
|---|---|
| Everything in one file | Mixes personal and team concerns (AP-18) |
| Only project-level | Can't accommodate personal preferences or module-specific rules |
| Only user + project | Module-specific rules would bloat the project-level file |
