import assert from "node:assert/strict";
import { test } from "node:test";
import worker from "../src/index.js";
import { greeting, slowPage } from "../src/pages.js";

test("greeting capitalises the name", () => {
  assert.equal(greeting("ada"), "Hello, Ada!");
});

test("slow page is a complete HTML document", () => {
  const html = slowPage();
  assert.match(html, /^<!doctype html>/);
  assert.match(html, /<h1>Weekly report<\/h1>/);
  assert.match(html, /<html lang="en">/);
});

test("/api/hello responds with JSON", async () => {
  const response = await worker.fetch(new Request("https://demo.test/api/hello?name=grace"), {});
  assert.deepEqual(await response.json(), { message: "Hello, Grace!" });
});

test("other paths fall through to static assets", async () => {
  const env = { ASSETS: { fetch: async () => new Response("asset") } };
  const response = await worker.fetch(new Request("https://demo.test/pricing"), env);
  assert.equal(await response.text(), "asset");
});
