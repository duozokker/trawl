import assert from 'node:assert/strict';
import { test } from 'node:test';
import { openShareLink, parseLink, ReadError } from '../src/links.js';

test('every way to write a page leads to one address', () => {
  /** @type {[string, string, string][]} */
  const cases = [
    ['https://twitter.com/NASA/status/2138009661886365950?s=20', 'post', 'https://x.com/NASA/status/2138009661886365950'],
    ['https://x.com/i/status/2138009661886365950', 'post', 'https://x.com/i/status/2138009661886365950'],
    ['x:@nasa', 'account', 'https://x.com/nasa'],
    ['x.com/NASA/', 'account', 'https://x.com/NASA'],
    ['tiktok:duolingo', 'account', 'https://www.tiktok.com/@duolingo'],
    ['https://m.tiktok.com/@duolingo/video/7724908160326110478?lang=en', 'post', 'https://www.tiktok.com/@duolingo/video/7724908160326110478'],
    ['https://youtu.be/rM0njdphTL8?t=3', 'post', 'https://www.youtube.com/watch?v=rM0njdphTL8'],
    ['https://www.youtube.com/shorts/rM0njdphTL8', 'post', 'https://www.youtube.com/watch?v=rM0njdphTL8'],
    ['https://www.youtube.com/@NASA/videos', 'account', 'https://www.youtube.com/@NASA'],
    ['youtube:channel/UCLA_DiR1FfKNvjuUpBHmylQ', 'account', 'https://www.youtube.com/channel/UCLA_DiR1FfKNvjuUpBHmylQ'],
    ['https://de.linkedin.com/company/nasa/about/', 'account', 'https://www.linkedin.com/company/nasa'],
    ['https://www.google.com/maps?cid=10222232094831998944&sort=lowest', 'place', 'https://www.google.com/maps?cid=10222232094831998944'],
    ['https://maps.app.goo.gl/abc123', 'place', 'https://maps.app.goo.gl/abc123'],
    ['http://goo.gl/maps/abc123', 'place', 'https://goo.gl/maps/abc123'],
    ['https://www.google.com/maps/search/?api=1&query=Eiffel+Tower&query_place_id=ChIJLU7jZClu5kcR4PcOOO6p3I0', 'place', 'https://www.google.com/maps/search/?api=1&query=Eiffel+Tower&query_place_id=ChIJLU7jZClu5kcR4PcOOO6p3I0'],
    ['https://www.google.com/maps/place/Eiffel+Tower/data=!4m2!3m1!1s0x47e66e2964e34e2d:0x8ddca9ee380ef7e0', 'place', 'https://www.google.com/maps/place/Eiffel+Tower/data=!4m2!3m1!1s0x47e66e2964e34e2d:0x8ddca9ee380ef7e0'],
  ];
  for (const [input, kind, url] of cases) {
    const page = parseLink(input);
    assert.deepEqual([page.kind, page.url], [kind, url], input);
  }
});

test('names what only the cloud reads', () => {
  for (const input of ['https://www.reddit.com/r/nasa', 'reddit:r/nasa', 'https://www.instagram.com/nasa', 'https://www.linkedin.com/in/someone',
    'https://www.linkedin.com/posts/nasa_1', 'https://x.com/search?q=nasa', 'https://www.youtube.com/results?search_query=nasa', 'https://www.tiktok.com/tag/nasa']) {
    assert.throws(() => parseLink(input), (error) => error instanceof ReadError && !!error.cloud, input);
  }
});

test('a link that could lead to another page than the one meant is refused', () => {
  for (const input of ['https://www.google.com/maps/search/coffee+Paris', 'https://www.google.com/maps/place/coffee+Paris', 'https://maps.google.com/maps?q=coffee',
    'https://www.google.com/maps/dir/Eiffel+Tower/Louvre/data=!4m2!3m1!1s0x47e66e2964e34e2d:0x8ddca9ee380ef7e0', 'https://goo.gl/abc123',
    'https://x.com/NASA/status/invalid', 'https://x.com/NASA/status', 'https://www.tiktok.com/@nasa/video/invalid']) {
    assert.throws(() => parseLink(input), (error) => error instanceof ReadError && !error.cloud, input);
  }
});

test('a share link of Google Maps is followed once, and its target checked', async (t) => {
  let target = '';
  const asked = t.mock.method(globalThis, 'fetch', async () => new Response(null, target ? { status: 302, headers: { location: target } } : { status: 404 }));
  const share = parseLink('https://maps.app.goo.gl/abc123');
  target = 'https://www.google.com/maps?cid=10222232094831998944';
  assert.equal((await openShareLink(share)).url, target);
  for (target of ['https://www.google.com/maps/search/restaurants/@21.1,-86.7', 'https://example.com/maps?cid=1', '']) {
    await assert.rejects(openShareLink(share), ReadError, target);
  }
  assert.equal(asked.mock.callCount(), 4);
  assert.equal((await openShareLink(parseLink('x:@nasa'))).url, 'https://x.com/nasa');
  assert.equal(asked.mock.callCount(), 4);
});

test('asks no other host', () => {
  for (const input of ['', 'nasa', 'http://127.0.0.1/', 'http://localhost:3000', 'https://example.com', 'https://x.com.example.com/nasa', 'https://evil@x.com/nasa',
    'https://x.com:8443/nasa', 'https://www.google.com/search?q=nasa', 'https://www.google.com.example.org/maps', 'file:///etc/passwd', '--proxy=http://example.com']) {
    assert.throws(() => parseLink(input), (error) => error instanceof ReadError && !error.cloud, input);
  }
});
