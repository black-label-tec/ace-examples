# Agent Tool Read-vs-Write Safety Snapshot (2026-12-11)

- **License:** CC-BY-4.0 (attribution link to [github.com/black-label-tec/ace-examples](https://github.com/black-label-tec/ace-examples) and [tryacee.com](https://tryacee.com/))
- **Interactive quiz:** [black-label-tec.github.io/ace-examples/](https://black-label-tec.github.io/ace-examples/)
- **Source:** Public unauthenticated Ace action catalog metadata (`https://tryacee.com/api/v1/catalog/{app}/tools`), snapshot date `2026-12-11`.
- **Reproduce live:** `node catalog.mjs github --json`, `node catalog.mjs slack --json`, `node catalog.mjs gmail --json`

## Summary Counts (Exact)

| App | Total actions | `reads: true` | `reads: false` |
| --- | ---: | ---: | ---: |
| `GITHUB` | 1310 | 693 | 617 |
| `SLACK` | 167 | 73 | 94 |
| `GMAIL` | 61 | 28 | 33 |
| **Total** | **1538** | **794** | **744** |

## Files

- `actions-2026-12-11.csv` — flat CSV (`app,action,reads`)
- `actions-2026-12-11.json` — metadata header + full JSON array

## Known Classifier Traps (Examples)

- Non-read-only actions whose names look read-only: `GITHUB_EXPORT_A_CODESPACE_FOR_THE_AUTHENTICATED_USER`, `GITHUB_RENDER_A_MARKDOWN_DOCUMENT`, `GITHUB_RENDER_MARKDOWN_RAW`
- Read-only actions containing write-like tokens: `GITHUB_DOWNLOAD_A_REPOSITORY_ARCHIVE_ZIP`, `GITHUB_GET_INFORMATION_ABOUT_A_SARIF_UPLOAD`, `GITHUB_PULLS_GET_MERGE_ASYNC_RESULT`, `SLACK_LIST_PENDING_WORKSPACE_INVITE_REQUESTS`, `GMAIL_LIST_SEND_AS`, `GMAIL_SETTINGS_SEND_AS_GET`

## Caveat

`reads` reflects catalog metadata, not OAuth scopes, runtime permissions, or proof that a tool has zero side effects. Always gate mutating tools explicitly (see [`mthburnsbarber-web/gated-mcp`](https://github.com/mthburnsbarber-web/gated-mcp)).
