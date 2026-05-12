---
context: fork
allowed-tools: [Read, Edit, Grep, Glob]
argument-hint: "function or module to refactor"
---

# Refactor

Guided refactoring with restricted tools. No Bash access — prevents accidentally running destructive commands during exploration. Context is forked to avoid polluting the main session.

## Process

1. **Analyze**: Read the target code and its usages (Grep for callers).
2. **Plan**: Before any edits, state:
   - What you're changing and why
   - Which files will be modified
   - Expected behavior preservation (same inputs → same outputs)
3. **Execute**: Make changes using Edit (never Write on existing files).
4. **Verify criteria**:
   - No function exceeds 50 lines after refactoring
   - No new `any` types introduced
   - All existing callers still compile (check types match)
   - Cyclomatic complexity reduced or maintained (never increased)

## Constraints

- Do NOT rename public exports without confirming all callers are updated.
- Do NOT split files without updating all import paths.
- Do NOT introduce new dependencies without explicit approval.
- If the refactoring would touch more than 5 files, STOP and suggest using plan mode instead.
