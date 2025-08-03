import { Hono } from "hono";
import { getCookie, setCookie } from "hono/cookie";
import * as uuid from "uuid";

const app = new Hono()
  .get("/user", async (c) => {
    console.log("Fetching user data...", uuid.v4.toString());
    const userData = {
      id: "user-id",
    };

    setCookie(c, "user_id", userData.id, {
      httpOnly: true,
      secure: true,
      sameSite: "Lax",
      maxAge: 60 * 60 * 24 * 7, // 1 week
    });

    return c.redirect("/user/redirect");
  })
  .get("/user/redirect", async (c) => {
    const cookie = getCookie(c, "user_id");
    console.log("Redirecting user with ID:", cookie);
    return c.json({ success: true, user_id: cookie });
  });

export default app;
