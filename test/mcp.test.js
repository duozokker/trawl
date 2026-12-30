import assert from 'node:assert/strict';
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { install } from '../src/sonde.js';
import { VERSION } from '../src/version.js';

const dir = await mkdtemp(join(tmpdir(), 'trawl-local-test-'));
after(() => rm(dir, { recursive: true, force: true }));

test('the official MCP client can use the server', async () => {
  const client = new Client({ name: 'test', version: '1.0.0' });
  await client.connect(new StdioClientTransport({
    command: process.execPath, args: [fileURLToPath(new URL('../src/cli.js', import.meta.url)), 'mcp'],
    env: { ...process.env, TRAWL_LOCAL_SONDE: '/nonexistent/sonde' }, stderr: 'inherit',
  }));
  try {
    const { tools } = await client.listTools();
    assert.deepEqual(tools.map(({ name }) => name), ['read_post', 'read_profile', 'list_posts', 'read_reviews']);
    assert.ok(JSON.stringify(tools).length < 5_000);

    const call = async (/** @type {string} */ name, /** @type {Record<string, unknown>} */ args) => {
      const { isError, content } = /** @type {any} */ (await client.callTool({ name, arguments: args }));
      return { isError, text: content[0].text };
    };
    // How to connect the cloud is said once, not with every answer.
    const first = await call('read_post', { url: 'https://www.reddit.com/r/nasa/comments/1/x/' });
    assert.equal(first.isError, true);
    assert.match(first.text, /does not read Reddit\..*trawlmcp\.com\/setup\.md/);
    assert.doesNotMatch((await call('read_profile', { url: 'https://www.instagram.com/nasa/' })).text, /https/);
    assert.match((await call('read_profile', { url: 'x:@nasa' })).text, /TRAWL_LOCAL_SONDE names \/nonexistent\/sonde/);
  } finally {
    await client.close();
  }
});

test('every file names the same version', async () => {
  for (const file of ['../package.json', '../package-lock.json', '../.claude-plugin/plugin.json']) {
    assert.equal(JSON.parse(await readFile(new URL(file, import.meta.url), 'utf8')).version, VERSION, file);
  }
});

test('a download with another checksum is not installed', { skip: !['linux', 'darwin'].includes(process.platform) }, async () => {
  process.env.TRAWL_LOCAL_DIR = dir;
  await assert.rejects(install(async () => new Response('not Sonde')), /does not have the expected checksum/);
  assert.deepEqual(await readdir(dir), []);
});
