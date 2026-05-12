import { handleCreateUser, handleUpdateEmail } from "../src/api/routes";

function makeValidToken(role: string = "admin"): string {
  const payload = { sub: "user-1", exp: Math.floor(Date.now() / 1000) + 3600, role };
  return `Bearer ${btoa(JSON.stringify(payload))}`;
}

describe("handleCreateUser", () => {
  it("returns AUTH_REQUIRED when no auth header provided", () => {
    const result = handleCreateUser(undefined, { email: "a@b.com", name: "Test" });
    expect(result.error).toBe("Authentication required");
    expect(result.code).toBe("AUTH_REQUIRED");
  });

  it("returns AUTH_FAILED when token is invalid", () => {
    const result = handleCreateUser("Bearer invalid", { email: "a@b.com", name: "Test" });
    expect(result.code).toBe("AUTH_FAILED");
  });

  it("returns FORBIDDEN when user is not admin", () => {
    const token = makeValidToken("user");
    const result = handleCreateUser(token, { email: "a@b.com", name: "Test" });
    expect(result.code).toBe("FORBIDDEN");
  });

  it("returns VALIDATION_ERROR when email is invalid", () => {
    const token = makeValidToken("admin");
    const result = handleCreateUser(token, { email: "not-an-email", name: "Test" });
    expect(result.code).toBe("VALIDATION_ERROR");
    expect(result.error).toContain("email");
  });

  it("creates user with valid admin token and valid body", () => {
    const token = makeValidToken("admin");
    const result = handleCreateUser(token, { email: "valid@example.com", name: "Test User" });
    expect(result.data).toBeDefined();
    expect(result.data?.email).toBe("valid@example.com");
    expect(result.data?.id).toMatch(/^usr_/);
  });
});

describe("handleUpdateEmail", () => {
  it("returns VALIDATION_ERROR for invalid email format", () => {
    const token = makeValidToken("user");
    const result = handleUpdateEmail(token, { email: "bad" });
    expect(result.code).toBe("VALIDATION_ERROR");
  });

  it("updates email with valid token and valid email", () => {
    const token = makeValidToken("user");
    const result = handleUpdateEmail(token, { email: "new@example.com" });
    expect(result.data?.updated).toBe(true);
  });
});
