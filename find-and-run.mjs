#!/usr/bin/env node
// Find the action for a task in plain words, show it, and run it only when told to.
//   ACE_API_KEY=ace_sk_… node find-and-run.mjs "list my open GitHub issues"
//   ACE_API_KEY=ace_sk_… node find-and-run.mjs "post a message in #sales" --run SLACK_SEND_MESSAGE '{"channel":"sales","text":"hi"}'
const BASE = "https://tryacee.com/api/v1";
const [task, flag, tool, args] = process.argv.slice(2);
const key = process.env.ACE_API_KEY;

async function call(path, body) {
  const response = await fetch(BASE + path, {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(60_000),
  });
  const answer = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`${path} answered ${response.status}: ${answer.message ?? answer.error ?? ""}`);
  return answer;
}

if (!task || !key) {
  console.error('usage: ACE_API_KEY=ace_sk_… find-and-run.mjs "<task>" [--run <tool> <json>]   (keys: https://tryacee.com/developers)');
  process.exitCode = 2;
} else if (flag === "--run") {
  console.log(JSON.stringify(await call(`/tools/${encodeURIComponent(tool)}/run`, { arguments: JSON.parse(args ?? "{}") }), null, 2));
} else {
  const { tools } = await call("/tools/find", { task });
  for (const t of tools ?? []) console.log(`${t.id}  ${t.description ?? ""}`.slice(0, 160));
  console.log("\nNothing was run. Add: --run <tool> '<arguments as JSON>'");
}
