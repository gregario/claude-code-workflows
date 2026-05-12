# User-Level CLAUDE.md Example

This file shows what belongs in `~/.claude/CLAUDE.md` — personal preferences that should NOT be in the project-level configuration.

```markdown
# My Personal Preferences

## Editor Integration
- I use VS Code with the Claude Code extension.
- I prefer dark mode output.
- Show me diffs before applying edits.

## Communication Style
- I prefer concise explanations over verbose ones.
- Show code examples rather than describing what to do.
- Skip "here's what I'll do" preambles — just do it.

## Workflow Preferences
- I like to see git status after each edit.
- I prefer atomic commits (one change per commit).
- Always use conventional commit messages.

## Language Preferences
- I'm most familiar with TypeScript and Python.
- When I ask for "a script," default to TypeScript unless I specify otherwise.
- I prefer functional patterns over class-based OOP.
```

## Why This Belongs at User Level

- These are personal to one developer, not team standards.
- Different team members have different editor preferences.
- Communication style varies per person.
- Putting these in `.claude/CLAUDE.md` would impose one person's preferences on the whole team (AP-18).
