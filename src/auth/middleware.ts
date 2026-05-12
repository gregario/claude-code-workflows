import { z } from "zod";

const TokenSchema = z.object({
  sub: z.string(),
  exp: z.number(),
  role: z.enum(["user", "admin", "moderator"]),
});

type Token = z.infer<typeof TokenSchema>;

export interface AuthResult {
  authenticated: boolean;
  userId: string | null;
  role: string | null;
  error: string | null;
}

export function validateToken(rawToken: string): AuthResult {
  if (!rawToken.startsWith("Bearer ")) {
    return { authenticated: false, userId: null, role: null, error: "Missing Bearer prefix" };
  }

  const tokenBody = rawToken.slice(7);
  if (tokenBody.length === 0) {
    return { authenticated: false, userId: null, role: null, error: "Empty token" };
  }

  try {
    const decoded = JSON.parse(atob(tokenBody));
    const parsed = TokenSchema.parse(decoded);

    if (parsed.exp < Date.now() / 1000) {
      return { authenticated: false, userId: parsed.sub, role: null, error: "Token expired" };
    }

    return { authenticated: true, userId: parsed.sub, role: parsed.role, error: null };
  } catch {
    return { authenticated: false, userId: null, role: null, error: "Invalid token format" };
  }
}
