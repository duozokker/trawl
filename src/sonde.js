// Gets Sonde (https://github.com/duozokker/sonde), the program that reads the pages, and runs it.
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, rename, rm, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { ReadError } from './links.js';

const run = promisify(execFile);

export const SONDE_VERSION = '0.4.0';
/** The SHA-256 of each release archive. They are written down here, so a changed download is refused. */
const BUILDS = {
  'linux-x64': ['x86_64-linux', 'a80bac92a81750a774cc430ca5cc9b8dfb7e84aa7462913620101cc27022be4d'],
  'linux-arm64': ['aarch64-linux', '94ff76164677542b5a390da0040a252296d3d68b4af53b83f894219c1cd1f76c'],
  'darwin-arm64': ['aarch64-macos', '68dab6b36aeb02a50161b5aec75c6f2be1f24f57afc881ad3520bb3f396a9032'],
};
const READ_TIMEOUT_MS = 45_000;
/** Reads at the same time. More from one address only makes a platform refuse it. */
const MAX_READS = 3;

export const dataDir = () => process.env.TRAWL_LOCAL_DIR || join(process.env.XDG_DATA_HOME || join(homedir(), '.local', 'share'), 'trawl-local');

/** @type {Promise<string> | undefined} */
let ready;
/** The path of Sonde, downloaded on first use. A failed download is tried again by the next read. */
export function ensureSonde() {
  ready ??= install().catch((error) => {
    ready = undefined;
    throw error;
  });
  return ready;
}

/** @param {typeof fetch} [get] */
export async function install(get = fetch) {
  const own = process.env.TRAWL_LOCAL_SONDE;
  if (own) {
    if (existsSync(own)) return own;
    throw new ReadError(`TRAWL_LOCAL_SONDE names ${own}, but there is no such file. Correct it, or remove it to use Sonde ${SONDE_VERSION}.`);
  }
  const dir = dataDir();
  const target = join(dir, `sonde-${SONDE_VERSION}`);
  if (existsSync(target)) return target;

  const machine = `${process.platform}-${process.arch}`;
  const [name, sha256] = BUILDS[/** @type {keyof typeof BUILDS} */ (machine)] ?? [];
  if (!name) {
    throw new ReadError(process.platform === 'win32'
      ? 'Sonde has no Windows build. Install and run Trawl Local inside WSL 2.'
      : `Sonde has no build for ${machine}. Build it (https://github.com/duozokker/sonde/blob/main/docs/install.md) and set TRAWL_LOCAL_SONDE to its path.`);
  }
  const url = `https://github.com/duozokker/sonde/releases/download/v${SONDE_VERSION}/sonde-${name}.tar.gz`;
  const archive = await get(url, { signal: AbortSignal.timeout(300_000) })
    .then(async (response) => (response.ok ? Buffer.from(await response.arrayBuffer()) : undefined)).catch(() => undefined);
  if (!archive) throw new ReadError(`Could not download Sonde from ${url}. Check the connection and try again.`);
  if (createHash('sha256').update(archive).digest('hex') !== sha256) {
    throw new ReadError(`The download from ${url} does not have the expected checksum. Nothing was installed.`);
  }
  await mkdir(dir, { recursive: true });
  const temporary = await mkdtemp(join(dir, 'download-'));
  try {
    await writeFile(join(temporary, 'sonde.tar.gz'), archive);
    await run('tar', ['-xzf', join(temporary, 'sonde.tar.gz'), '-C', temporary]);
    const program = join(temporary, `sonde-${name}`, 'sonde');
    await run(program, ['--version']).catch(() => {
      throw new ReadError('Sonde does not start on this system. On Linux its ready program needs glibc, which Alpine does not have. Build it (https://github.com/duozokker/sonde/blob/main/docs/install.md) and set TRAWL_LOCAL_SONDE to its path.');
    });
    await rename(program, target);
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
  return target;
}

/** @typedef {{ title?: string, url?: string, text?: string, topic?: string, published_date?: string | null, fields?: Record<string, any> }} SondeRecord */
/** @typedef {{ status?: number, challenge?: { kind?: string }, page?: { records?: SondeRecord[] } }} SondeAnswer */

let reading = 0;
/** @type {(() => void)[]} */
const waiting = [];

/** @param {string} url @param {number} items @param {AbortSignal} [signal] @returns {Promise<SondeAnswer>} */
export async function scrape(url, items, signal) {
  const sonde = await ensureSonde();
  if (reading >= MAX_READS) await new Promise((go) => waiting.push(() => go(undefined)));
  else reading += 1;
  try {
    signal?.throwIfAborted();
    const { SONDE_URL, SONDE_API_TOKEN, ...env } = process.env; // A Sonde server elsewhere would not be a local read.
    const { stdout } = await run(sonde, ['scrape', '--json', '--max-items', String(items), '--', url], {
      // These pages never need a browser, so none is started on the person's machine.
      env: { ...env, SONDE_DATA_DIR: join(dataDir(), 'sonde-data'), SONDE_CHROMIUM_PATH: '/nonexistent' },
      maxBuffer: 64 * 1024 * 1024, timeout: READ_TIMEOUT_MS, signal,
    });
    return JSON.parse(stdout);
  } catch (error) {
    if (signal?.aborted) throw error;
    const { killed } = /** @type {{ killed?: boolean }} */ (error);
    throw new ReadError(killed
      ? `The page did not answer within ${READ_TIMEOUT_MS / 1000} seconds. Try once more, with a lower limit if you set one.`
      : 'Sonde could not read the page. Check the internet connection, then try once more.');
  } finally {
    const next = waiting.shift();
    if (next) next();
    else reading -= 1;
  }
}
