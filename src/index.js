// Worker code for the demo site. Static pages come from ./public; this file
// only serves the two dynamic routes.
import { greeting, slowPage, SLOW_DELAY_MS } from "./pages.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/hello") {
      return Response.json({ message: greeting(url.searchParams.get("name") ?? "world") });
    }

    if (url.pathname === "/slow") {
      // PLANTED PROBLEM (latency): the page waits on a pretend upstream before
      // sending a single byte, so TTFB and LCP are both well over 600 ms.
      await new Promise((resolve) => setTimeout(resolve, SLOW_DELAY_MS));
      return new Response(slowPage(), { headers: { "content-type": "text/html; charset=utf-8" } });
    }

    return env.ASSETS.fetch(request);
  },
};
