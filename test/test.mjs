import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import test from "node:test";
import { fromAce, handler } from "../webhook.mjs";

const secret = "test-secret";
const sign = (timestamp, body, s = secret) => "sha256=" + createHmac("sha256", s).update(`${timestamp}.${body}`).digest("hex");

test("a signed event is accepted; a changed body, time or secret is not", () => {
  const body = '{"type":"issue.created"}';
  const ok = { signature: sign("1", body), timestamp: "1", rawBody: Buffer.from(body), secret };
  assert.equal(fromAce(ok), true);
  assert.equal(fromAce({ ...ok, rawBody: Buffer.from(body + " ") }), false);
  assert.equal(fromAce({ ...ok, timestamp: "2" }), false);
  assert.equal(fromAce({ ...ok, secret: "other" }), false);
  assert.equal(fromAce({ ...ok, signature: undefined }), false);
});

test("the handler refuses an unsigned post and passes a signed one on", async () => {
  const events = [];
  const server = createServer(handler(secret, (e) => events.push(e))).listen(0);
  const url = `http://127.0.0.1:${server.address().port}/`;
  assert.equal((await fetch(url, { method: "POST", body: "{}" })).status, 401);
  const body = '{"a":1}';
  const headers = { "x-ace-timestamp": "9", "x-ace-signature": sign("9", body) };
  assert.equal((await fetch(url, { method: "POST", body, headers })).status, 204);
  assert.deepEqual(events, [{ a: 1 }]);
  server.close();
});

test("the client settings are valid and hold no real key", () => {
  for (const f of ["cursor", "vscode"]) {
    const text = readFileSync(new URL(`../mcp/${f}.json`, import.meta.url), "utf8");
    JSON.parse(text);
    assert.match(text, /ace_sk_YOUR_KEY/);
  }
});

test("live: the public catalog answers without a key", { skip: !process.env.LIVE }, async () => {
  const { get, actions } = await import("../catalog.mjs");
  const { apps } = await get("/catalog?search=slack");
  assert.ok(apps.some((a) => a.id === "slack"));
  assert.ok((await actions("slack")).length > 10);
});

test("live: the MCP server asks for a key instead of failing", { skip: !process.env.LIVE }, async () => {
  const r = await fetch("https://tryacee.com/mcp", {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
  });
  assert.equal(r.status, 401);
  assert.match((await r.json()).error.message, /API key/);
});
