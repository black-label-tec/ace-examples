#!/usr/bin/env node
// What can an app do through Ace? No API key needed.
//   node catalog.mjs slack            the app and its actions, split into those that read and those that change something
//   node catalog.mjs slack --json
const BASE = "https://tryacee.com/api/v1";

export async function get(path) {
  const response = await fetch(BASE + path, { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`${path} answered ${response.status}`);
  return response.json();
}

export async function actions(app) {
  const tools = [];
  let cursor = null;
  do {
    const page = await get(`/catalog/${encodeURIComponent(app)}/tools${cursor ? `?cursor=${encodeURIComponent(cursor)}` : ""}`);
    tools.push(...page.tools);
    cursor = page.nextCursor ?? page.cursor ?? null;
  } while (cursor && tools.length < 5000);
  return tools;
}

export async function main([app, flag]) {
  if (!app) {
    console.error("usage: catalog.mjs <app> [--json]");
    return 2;
  }
  const { apps } = await get(`/catalog?search=${encodeURIComponent(app)}`);
  const found = apps.find((a) => a.id === app) ?? apps[0];
  if (!found) {
    console.error(`No app matches "${app}".`);
    return 1;
  }
  const tools = await actions(found.id);
  if (flag === "--json") {
    console.log(JSON.stringify({ app: found.id, name: found.name, tools }, null, 2));
    return 0;
  }
  const reads = tools.filter((t) => t.reads);
  console.log(`${found.name}: ${tools.length} actions, ${reads.length} read, ${tools.length - reads.length} change something`);
  for (const t of tools.slice(0, 12)) console.log(`  ${t.reads ? "reads  " : "changes"}  ${t.id}`);
  if (tools.length > 12) console.log(`  and ${tools.length - 12} more (--json lists all)`);
  return 0;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split("/").pop())) process.exitCode = await main(process.argv.slice(2));
