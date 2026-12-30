# Ace examples

[**Play Expert: 8 cases**](https://black-label-tec.github.io/ace-examples/#expert) · [Is that read-only? Play six rounds](https://black-label-tec.github.io/ace-examples/) · [Explore the source](docs/index.html) · [Discuss a label](https://github.com/black-label-tec/ace-examples/discussions)

Can you tell which tools Ace marks read-only? In Expert mode, pick the exact set in each case. Any number of the four actions can qualify, including none. One extra pick or one omission costs the point. Review missed calls and shuffle the choices on replay.

The six-round warm-up and Expert mode use a December 11, 2026 snapshot of 1,538 GitHub, Slack and Gmail actions. Nothing runs when you answer. The labels describe catalog metadata, not permissions or proof of side effects.

[![Expert case: Which release preparation actions does Ace mark read-only?](docs/challenge.png)](https://black-label-tec.github.io/ace-examples/#expert)

## Run the examples

Small programs for the [Ace](https://tryacee.com/) API and MCP server. Copy one and change it. No dependencies, Node 20 or newer.

[Ace](https://tryacee.com/) is an AI assistant for Mac, Windows and iPhone. Apps you connect once (Gmail, Slack, GitHub, Notion, HubSpot, Google Sheets and others) work in Ace, in other AI chats over MCP, and in your own code.

| File | What it does | Needs a key |
| --- | --- | --- |
| [`catalog.mjs`](catalog.mjs) | Lists what an app can do, and the read classification each action carries. | no |
| [`find-and-run.mjs`](find-and-run.mjs) | Finds the action for a task in plain words. Runs nothing until you add `--run`. | yes |
| [`webhook.mjs`](webhook.mjs) | Checks the signature of an event before you trust it. | signing secret |
| [`mcp/`](mcp) | Settings for Claude Code, Cursor and VS Code. | yes |

## Try it without an account

The command below queries the current catalog, so the counts may change. Use `node catalog.mjs slack --json` to inspect the actual `reads` flags. The CLI shorthand “changes” means `reads: false`, not proof that the action stores a change.

```console
$ node catalog.mjs slack
Slack: 167 actions, 73 read, 94 change something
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

## Related Black Label developer tools

For software engineering and authorized security research, see [Utah](https://aithatsee.com/) and its [API and MCP developer documentation](https://aithatsee.com/utah/developers). The separate [Utah examples repository](https://github.com/black-label-tec/utah-examples) contains runnable client examples.

## Tests

`npm test` runs offline. `npm run test:live` also asks the public endpoints; it runs here every Monday, so an example that stops working is noticed.

MIT. Ace is made by [Black Label Tech](https://blacklabeltec.com/).
