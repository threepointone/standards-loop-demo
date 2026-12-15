// lodash is pinned to an old version on purpose (see README). Only
// `capitalize` is used, on a short string, which none of the known
// advisories for this version affect.
import capitalize from "lodash/capitalize.js";

/** How long /slow pretends to wait for an upstream service. */
export const SLOW_DELAY_MS = 900;

export function greeting(name) {
  return `Hello, ${capitalize(String(name).slice(0, 40))}!`;
}

export function slowPage() {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Report · Standards Loop Demo</title>
    <link rel="stylesheet" href="/style.css" />
  </head>
  <body>
    <header><a href="/">Standards Loop Demo</a></header>
    <main>
      <h1>Weekly report</h1>
      <p>This page is rendered by the Worker after waiting ${SLOW_DELAY_MS} ms for a pretend upstream.</p>
      <p>${greeting("reader")}</p>
    </main>
  </body>
</html>`;
}
