# TypeScript Rules

## Types
- No `any`. Use `unknown` for truly unknown types, then narrow with type guards.
- Explicit return types on all exported functions.
- Prefer interfaces over type aliases for object shapes (they have better error messages).
- Use `readonly` on properties that shouldn't be mutated after construction.

## Patterns
- Prefer `const` assertions for literal types: `as const`.
- Use discriminated unions over type casting for polymorphism.
- Prefer `Map<K, V>` over `Record<string, V>` when keys are dynamic.
- Use `satisfies` for type checking without widening.

## Naming
- Interfaces: PascalCase, no `I` prefix (use `User` not `IUser`).
- Types: PascalCase.
- Functions/variables: camelCase.
- Constants: UPPER_SNAKE_CASE only for true environment constants.
- Files: kebab-case (e.g., `user-service.ts`).

## Imports
- Order: node builtins → external packages → internal modules → relative.
- No circular imports. If needed, extract shared types to a separate file.
- Prefer named imports over namespace imports (`import { x }` over `import * as`).
