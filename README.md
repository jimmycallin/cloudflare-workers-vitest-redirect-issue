# Cloudflare Workers Testing Redirect Issue Demo

## The Issue

When using `SELF.fetch()` in tests, it automatically follows redirects but doesn't carry cookies from the initial response to the redirected request. This breaks testing scenarios that rely on cookie-based session management across redirects.

You can reproduce this by running `npx vitest --run test/redirect-issue.test.ts`.

The issue occurs because:

- `SELF.fetch()` automatically follows redirects (no way to disable)
- Cookies set in the redirect response are not applied to the subsequent request
- No manual control over the redirect flow for testing purposes

### Current Workaround

Use Hono's `testClient` or `app.request()` directly to test individual endpoints without relying on the full redirect flow:

```javascript
import { testClient } from "hono/testing";

const client = testClient(app);
const response = await client.user.$get();
// Test the redirect response directly instead of following it
```

Unfortunately, to my knowledge this workaround doesn't work as soon as you want to integrate your tests with D1.
