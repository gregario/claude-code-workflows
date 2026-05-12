import { validateToken, AuthResult } from "../auth/middleware";
import { validate, CreateUserSchema, UpdateEmailSchema, CreateUserInput } from "./validation";

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  code?: string;
}

export function handleCreateUser(
  authHeader: string | undefined,
  body: unknown
): ApiResponse<{ id: string; email: string }> {
  if (!authHeader) {
    return { error: "Authentication required", code: "AUTH_REQUIRED" };
  }

  const auth: AuthResult = validateToken(authHeader);
  if (!auth.authenticated) {
    return { error: auth.error ?? "Authentication failed", code: "AUTH_FAILED" };
  }

  if (auth.role !== "admin") {
    return { error: "Admin role required", code: "FORBIDDEN" };
  }

  const validation = validate(CreateUserSchema, body);
  if (!validation.success) {
    return { error: validation.errors?.join("; ") ?? "Validation failed", code: "VALIDATION_ERROR" };
  }

  const user = validation.data as CreateUserInput;
  return { data: { id: `usr_${Date.now()}`, email: user.email } };
}

export function handleUpdateEmail(
  authHeader: string | undefined,
  body: unknown
): ApiResponse<{ updated: boolean }> {
  if (!authHeader) {
    return { error: "Authentication required", code: "AUTH_REQUIRED" };
  }

  const auth = validateToken(authHeader);
  if (!auth.authenticated) {
    return { error: auth.error ?? "Authentication failed", code: "AUTH_FAILED" };
  }

  const validation = validate(UpdateEmailSchema, body);
  if (!validation.success) {
    return { error: validation.errors?.join("; ") ?? "Validation failed", code: "VALIDATION_ERROR" };
  }

  return { data: { updated: true } };
}
