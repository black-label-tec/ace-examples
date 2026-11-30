#!/bin/sh
# Ace's MCP server for Claude Code. The key stays in your environment.
claude mcp add --transport http ace https://tryacee.com/mcp --header "Authorization: Bearer ${ACE_API_KEY:?create one at https://tryacee.com/developers}"
