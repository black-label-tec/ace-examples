# Ace examples

Small programs for the [Ace](https://tryacee.com/) API and MCP server. Copy one and change it. No dependencies, Node 20 or newer.

[Ace](https://tryacee.com/) is an AI assistant for Mac, Windows and iPhone. Apps you connect once (Gmail, Slack, GitHub, Notion, HubSpot, Google Sheets and others) work in Ace, in other AI chats over MCP, and in your own code.

| File | What it does | Needs a key |
| --- | --- | --- |
| [`catalog.mjs`](catalog.mjs) | Lists what an app can do, and which of its actions read and which change something. | no |
| [`find-and-run.mjs`](find-and-run.mjs) | Finds the action for a task in plain words. Runs nothing until you add `--run`. | yes |
| [`webhook.mjs`](webhook.mjs) | Checks the signature of an event before you trust it. | signing secret |
| [`mcp/`](mcp) | Settings for Claude Code, Cursor and VS Code. | yes |

## Try it without an account

```console
$ node catalog.mjs slack
Slack: 165 actions, 72 read, 93 change something
  changes  SLACK_ADD_CALL_PARTICIPANTS
  …
```

## With a key

Make one at [tryacee.com/developers](https://tryacee.com/developers). A key can be limited to reading, connecting or running. Keep it in your environment, never in a file you commit.

```bash
export ACE_API_KEY=ace_sk_…
node find-and-run.mjs "list my open GitHub issues"
```

Any MCP client reaches the same apps at `https://tryacee.com/mcp` (Streamable HTTP, `Authorization: Bearer <key>`):

```bash
./mcp/claude-code.sh
```

## Webhooks: the part that goes wrong

Sign the **bytes you received**, not the JSON you parsed and printed again. `webhook.mjs` keeps the raw body, compares in constant time and answers before it does any work. The tests change the body by one space and the signature fails.

## Reference

[OpenAPI](https://tryacee.com/openapi.json) · [Developer page, SDKs and keys](https://tryacee.com/developers) · [Integrations](https://tryacee.com/integrations)

## Tests

`npm test` runs offline. `npm run test:live` also asks the public endpoints; it runs here every Monday, so an example that stops working is noticed.

MIT. Ace is made by [Black Label Tech](https://blacklabeltec.com/).
