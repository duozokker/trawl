#!/usr/bin/env node
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseLink } from './links.js';
import { explain, serve } from './mcp.js';
import { ensureSonde, SONDE_VERSION } from './sonde.js';
import { callTool } from './tools.js';
import { VERSION } from './version.js';

const HELP = `trawl-local https://x.com/NASA

Reads one public page and prints it: an X, TikTok or YouTube post or account, a LinkedIn company, a Google Maps place.

  trawl-local <link>              read it; for a place, its newest reviews
  trawl-local list <link> [n]     the newest videos of a TikTok or YouTube account
  trawl-local setup               get Sonde and show how to connect your assistant
  trawl-local mcp                 the MCP server on stdio, for your assistant
  trawl-local --version
`;

/** @param {string} name @param {object} args */
async function print(name, args) {
  const { header, data } = await callTool(name, args);
  console.log(`${header}\n${JSON.stringify(data, null, 2)}`);
}

/** The command that starts the server, with full paths: desktop apps do not know the PATH of the shell. */
function command() {
  const launcher = process.env.TRAWL_LOCAL_LAUNCHER;
  return launcher ? [launcher, 'mcp'] : [process.execPath, fileURLToPath(import.meta.url), 'mcp'];
}

async function setup() {
  console.log(`Getting Sonde ${SONDE_VERSION}, about 20 MB, if it is not here yet.`);
  await ensureSonde();
  const parts = command();
  const line = parts.map((part) => (/^[\w./-]+$/.test(part) ? part : `'${part}'`)).join(' ');
  const desktop = process.platform === 'darwin'
    ? join(homedir(), 'Library', 'Application Support', 'Claude', 'claude_desktop_config.json')
    : join(homedir(), '.config', 'Claude', 'claude_desktop_config.json');
  console.log(`Ready. Connect your assistant:

Claude Code
  claude mcp add --scope user trawl-local -- ${line}

Codex
  codex mcp add trawl-local -- ${line}

Cursor: ${join(homedir(), '.cursor', 'mcp.json')}
Claude Desktop: ${desktop}
  Add this entry, next to servers that are already there, and restart the app:
${JSON.stringify({ mcpServers: { 'trawl-local': { command: parts[0], args: parts.slice(1) } } }, null, 2)}

Then ask: "What do visitors of the Eiffel Tower complain about most? https://www.google.com/maps?cid=10222232094831998944"`);
}

/** @param {string[]} argv */
async function main([first, ...rest]) {
  if (first === 'mcp') return serve();
  if (first === 'setup') return setup();
  if (first === '--version') return console.log(VERSION);
  if (!first || first.startsWith('-') || first === 'help') return console.log(HELP);
  if (first === 'list') return print('list_posts', { url: rest[0], ...(rest[1] ? { limit: Number(rest[1]) } : {}) });
  const { kind } = parseLink(first);
  return print(kind === 'post' ? 'read_post' : kind === 'place' ? 'read_reviews' : 'read_profile', { url: first });
}

main(process.argv.slice(2)).catch((error) => {
  console.error(explain(error));
  process.exitCode = 1;
});
