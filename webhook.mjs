// Check that an event really came from Ace before you trust it.
// Ace signs every forwarded event: X-Ace-Signature is sha256=HMAC(signingSecret, X-Ace-Timestamp + "." + body).
import { createHmac, timingSafeEqual } from "node:crypto";
import { createServer } from "node:http";
import { fileURLToPath } from "node:url";

/** `rawBody` is the bytes as they arrived. Parsing and printing JSON again gives other bytes and another signature. */
export function fromAce({ signature, timestamp, rawBody, secret }) {
  if (!signature || !timestamp || !secret) return false;
  const expected = Buffer.from("sha256=" + createHmac("sha256", secret).update(`${timestamp}.`).update(rawBody).digest("hex"));
  const given = Buffer.from(signature);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export function handler(secret, onEvent) {
  return (request, response) => {
    const parts = [];
    request.on("data", (part) => parts.push(part));
    request.on("end", () => {
      const rawBody = Buffer.concat(parts);
      const { "x-ace-signature": signature, "x-ace-timestamp": timestamp } = request.headers;
      if (!fromAce({ signature, timestamp, rawBody, secret })) return response.writeHead(401).end();
      response.writeHead(204).end(); // answer first: Ace tries a delivery three times
      onEvent(JSON.parse(rawBody));
    });
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const secret = process.env.ACE_SIGNING_SECRET;
  if (!secret) throw new Error("Set ACE_SIGNING_SECRET to the secret shown when you made the trigger.");
  createServer(handler(secret, (event) => console.log(event))).listen(8787, () => console.log("http://127.0.0.1:8787"));
}
