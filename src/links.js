// Turns a link or a shorthand such as x:@nasa into the page to read. Only the pages listed here are ever requested.

/** @typedef {'x' | 'tiktok' | 'youtube' | 'linkedin' | 'maps'} Platform */
/** @typedef {{ platform: Platform, kind: 'post' | 'account' | 'place', url: string, id?: string }} Page */

/** A read that failed in a way the caller can act on. `cloud` names what Trawl Local does not read. */
export class ReadError extends Error {
  /** @param {string} message @param {string} [cloud] */
  constructor(message, cloud) {
    super(message);
    this.cloud = cloud;
  }
}

const SHORTHAND = {
  x: 'https://x.com/',
  tiktok: 'https://www.tiktok.com/',
  youtube: 'https://www.youtube.com/',
  linkedin: 'https://www.linkedin.com/',
  reddit: 'https://www.reddit.com/',
  instagram: 'https://www.instagram.com/',
};
const EXAMPLES = 'https://x.com/NASA, tiktok:@duolingo, https://www.youtube.com/watch?v=…, linkedin:company/nasa';
/** Pages of x.com that look like an account. */
const X_PAGES = new Set(['search', 'hashtag', 'explore', 'home', 'i', 'intent', 'share', 'settings', 'messages', 'notifications', 'login']);

/** A Google Maps link with the id of its place. A name alone is a search: Google picks a place, and maybe not the one that was meant. */
const ONE_PLACE = /[?&](cid=\d|ftid=0x|query_place_id=\w)|\/maps\/place\/.*(place_id:\w|0x[\da-f]+:0x[\da-f]+)/i;
const MAPS_SHARE = /^https:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps)\//;

/** @param {string} what @returns {never} */
const cloud = (what) => {
  throw new ReadError(`Trawl Local does not read ${what}.`, what);
};

/** @param {string} input @returns {Page} */
export function parseLink(input) {
  const url = toUrl(input.trim());
  const host = url.hostname.toLowerCase().replace(/^(www|m|mobile)\./, '');
  const path = url.pathname.split('/').filter(Boolean).map(decode);
  const page = PLATFORMS.find(([hosts]) => hosts.test(host))?.[1](path, url, host);
  if (page) return page;
  throw new ReadError(`Trawl Local cannot read "${input}". Give the link of one post, video, account, company page or place, for example ${EXAMPLES}.`);
}

/** @type {[RegExp, (path: string[], url: URL, host: string) => Page | undefined][]} */
const PLATFORMS = [
  [/^(x|twitter)\.com$/, ([first = '', second, id = '']) => {
    if (second === 'status' && /^\d+$/.test(id)) return { platform: 'x', kind: 'post', id, url: `https://x.com/${encodeURIComponent(first)}/status/${id}` };
    const handle = first.replace(/^@/, '');
    if (X_PAGES.has(handle.toLowerCase())) return cloud('X search and hashtags');
    if (second === 'status') return undefined;
    if (/^\w{1,15}$/.test(handle)) return { platform: 'x', kind: 'account', url: `https://x.com/${handle}` };
  }],
  [/^tiktok\.com$/, ([first = '', second, id = '']) => {
    if (first === 'tag') return cloud('TikTok hashtags');
    if (!/^@[\w.]+$/.test(first)) return undefined;
    if ((second === 'video' || second === 'photo') && /^\d+$/.test(id)) {
      return { platform: 'tiktok', kind: 'post', id, url: `https://www.tiktok.com/${first}/${second}/${id}` };
    }
    if (second === 'video' || second === 'photo') return undefined;
    return { platform: 'tiktok', kind: 'account', url: `https://www.tiktok.com/${first}` };
  }],
  [/^(youtube\.com|youtu\.be)$/, ([first = '', second = ''], url, host) => {
    const id = host === 'youtu.be' ? first : first === 'watch' ? url.searchParams.get('v') ?? '' : /^(shorts|live|embed)$/.test(first) ? second : '';
    if (/^[\w-]{11}$/.test(id)) return { platform: 'youtube', kind: 'post', id, url: `https://www.youtube.com/watch?v=${id}` };
    if (host === 'youtu.be') return undefined;
    if (first === 'results' || first === 'hashtag') return cloud('YouTube search and hashtags');
    if (/^@./.test(first)) return { platform: 'youtube', kind: 'account', url: `https://www.youtube.com/${encodeURIComponent(first).replace('%40', '@')}` };
    if (/^(channel|c|user)$/.test(first) && second) return { platform: 'youtube', kind: 'account', url: `https://www.youtube.com/${first}/${encodeURIComponent(second)}` };
  }],
  // Country subdomains (de.linkedin.com) show the same pages.
  [/^([a-z]{2}\.)?linkedin\.com$/, ([first, slug]) => {
    if (/^(company|school|showcase)$/.test(first ?? '') && slug) {
      return { platform: 'linkedin', kind: 'account', url: `https://www.linkedin.com/${first}/${encodeURIComponent(slug)}` };
    }
    return cloud(first === 'in' ? 'LinkedIn people' : 'LinkedIn posts, jobs and search');
  }],
  [/^((maps\.)?google\.[a-z]{2,3}(\.[a-z]{2})?|(maps\.app\.)?goo\.gl)$/, ([first], url, host) => {
    if (!host.startsWith('maps.') && first !== 'maps') return undefined;
    url.protocol = 'https:';
    url.searchParams.delete('sort');
    if (!MAPS_SHARE.test(url.href) && !ONE_PLACE.test(decode(url.href))) {
      throw new ReadError('This Google Maps link does not name one place, and a search could return the wrong one. Open the place in Google Maps and copy its link from the address bar or the share button.');
    }
    return { platform: 'maps', kind: 'place', url: url.href };
  }],
  [/(^|\.)reddit\.com$|^redd\.it$/, () => cloud('Reddit')],
  [/^instagram\.com$/, () => cloud('Instagram')],
];

/**
 * The page behind a share link of Google Maps. It can be a search or a route, so it is checked like a link somebody gave.
 * @param {Page} page @param {AbortSignal} [signal] @returns {Promise<Page>}
 */
export async function openShareLink(page, signal) {
  if (!MAPS_SHARE.test(page.url)) return page;
  const timeout = AbortSignal.timeout(15_000);
  const answer = await fetch(page.url, { redirect: 'manual', signal: signal ? AbortSignal.any([signal, timeout]) : timeout }).catch(() => undefined);
  if (!answer) throw new ReadError('Google Maps did not answer. Check the internet connection, then try once more.');
  const target = answer.headers.get('location');
  if (!target) throw new ReadError(`Google Maps does not know ${page.url}. Copy the link of the place again.`);
  return parseLink(target);
}

/** @param {string} input @returns {URL} */
function toUrl(input) {
  const short = /^(x|tiktok|youtube|linkedin|reddit|instagram):(?!\/\/)(.+)$/i.exec(input);
  const [, name = '', rest = ''] = short ?? [];
  const base = SHORTHAND[/** @type {keyof typeof SHORTHAND} */ (name.toLowerCase())];
  // TikTok and YouTube write the @ in the address; people leave it out.
  const tail = /^(tiktok|youtube)$/i.test(name) && !/^@|\//.test(rest) ? `@${rest}` : rest;
  const text = base ? base + tail : /^https?:\/\//i.test(input) ? input : `https://${input}`;
  const url = URL.canParse(text) ? new URL(text) : undefined;
  if (!url || !url.hostname.includes('.') || url.username || url.port) {
    throw new ReadError(`"${input}" is not a link. Examples: ${EXAMPLES}.`);
  }
  return url;
}

/** @param {string} part */
function decode(part) {
  try {
    return decodeURIComponent(part);
  } catch {
    return part;
  }
}
