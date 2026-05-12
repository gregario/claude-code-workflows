import { validateToken } from "../src/auth/middleware";
import { createSession, isSessionValid, remainingTimeMs } from "../src/auth/session";

describe("validateToken", () => {
  it("returns error when Bearer prefix is missing", () => {
    const result = validateToken("some-random-token");
    expect(result.authenticated).toBe(false);
    expect(result.error).toBe("Missing Bearer prefix");
  });

  it("returns error when token body is empty", () => {
    const result = validateToken("Bearer ");
    expect(result.authenticated).toBe(false);
    expect(result.error).toBe("Empty token");
  });

  it("returns error when token is malformed base64", () => {
    const result = validateToken("Bearer not-valid-base64!!!");
    expect(result.authenticated).toBe(false);
    expect(result.error).toBe("Invalid token format");
  });

  it("returns error when token has expired", () => {
    const payload = { sub: "user-123", exp: Math.floor(Date.now() / 1000) - 3600, role: "user" };
    const token = btoa(JSON.stringify(payload));
    const result = validateToken(`Bearer ${token}`);
    expect(result.authenticated).toBe(false);
    expect(result.userId).toBe("user-123");
    expect(result.error).toBe("Token expired");
  });

  it("authenticates valid non-expired token with correct role", () => {
    const payload = { sub: "user-456", exp: Math.floor(Date.now() / 1000) + 3600, role: "admin" };
    const token = btoa(JSON.stringify(payload));
    const result = validateToken(`Bearer ${token}`);
    expect(result.authenticated).toBe(true);
    expect(result.userId).toBe("user-456");
    expect(result.role).toBe("admin");
    expect(result.error).toBeNull();
  });
});

describe("session management", () => {
  it("creates session with correct expiry based on duration", () => {
    const session = createSession("user-1", 60000);
    expect(session.userId).toBe("user-1");
    expect(session.expiresAt - session.createdAt).toBe(60000);
    expect(session.id).toMatch(/^sess_/);
  });

  it("reports valid session as valid", () => {
    const session = createSession("user-1", 60000);
    expect(isSessionValid(session)).toBe(true);
  });

  it("reports expired session as invalid", () => {
    const session = createSession("user-1", -1);
    expect(isSessionValid(session)).toBe(false);
  });

  it("returns zero remaining time for expired session", () => {
    const session = createSession("user-1", -1);
    expect(remainingTimeMs(session)).toBe(0);
  });
});
