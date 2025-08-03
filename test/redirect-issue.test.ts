import { describe, it, expect } from "vitest";
import { SELF } from "cloudflare:test";
import { testClient } from "hono/testing";
import app from "../src/index.ts";

describe("Redirect cookie issue", () => {
  const client = testClient(app);
  it("WORKING: should successfully redirect and retrieve cookie data with SELF.fetch", async () => {
    const response = await client.user.$get("http://example.com/user");
    console.log("Response status:", response);
    expect(response.status).toBe(302); // Redirect status

    const cookie = response.headers.get("set-cookie");
    expect(cookie).toContain("user_id=user-id");
  });

  it("BROKEN: should successfully redirect and retrieve cookie data with SELF.fetch", async () => {
    // This test fails because SELF.fetch follows redirects while
    // not applying cookies.

    // At the very least there should be a way to disable following redirects
    // so we can manually handle them in the test, correctly applying cookies across redirects,
    // or both.
    // Right now, it just returns the final response without cookies and not sure how to work around this.

    const response = await SELF.fetch("https://api.example.com/user");
    const data = await response.json();
    expect(data).toEqual({
      success: true,
      user: "user-id",
    });
  });
});
