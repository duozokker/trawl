import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { callTool } from '../src/tools.js';

const answers = JSON.parse(readFileSync(new URL('fixtures/answers.json', import.meta.url), 'utf8'));
/** Runs a tool on a recorded answer and says what Sonde was asked. @param {string} name @param {object} args @param {string} answer */
async function run(name, args, answer) {
  /** @type {unknown[]} */
  let asked = [];
  const read = async (/** @type {string} */ url, /** @type {number} */ items) => {
    asked = [url, items];
    return answers[answer];
  };
  const { header, data } = await callTool(name, args, { read });
  return { header, data: /** @type {any} */ (data), asked };
}

test('read_post', async () => {
  const x = await run('read_post', { url: 'https://x.com/NASA/status/2138009661886365950', comments: 5 }, 'xPost');
  assert.deepEqual(x.asked, ['https://x.com/NASA/status/2138009661886365950', 0]);
  assert.equal(x.data.handle, 'NASA');
  assert.equal(x.data.images, 1);
  assert.match(x.header, /comments are read on TikTok only/);

  const youtube = await run('read_post', { url: 'https://youtu.be/rM0njdphTL8', text_chars: 20 }, 'youtubePost');
  assert.equal(youtube.data.title, 'Artemis Accords: Building a Moon Base');
  assert.match(youtube.data.text, /^40% of the world’s n…\[\+\d+ characters\]$/);
  assert.equal(youtube.data.transcript, undefined);
  assert.match(youtube.header, /no transcript/);
});

test('read_post adds TikTok comments once each and without names', async () => {
  const { data, asked, header } = await run('read_post', { url: 'https://www.tiktok.com/@duolingo/video/7724908160326110478', comments: 5 }, 'tiktokComments');
  assert.equal(asked[1], 5);
  assert.deepEqual(data.comments_read.map((/** @type {any} */ item) => item.text), ['First comment', 'Second comment']);
  assert.doesNotMatch(JSON.stringify(data), /made ?up/i);
  assert.match(data.transcript, /^wabbing/);
  assert.doesNotMatch(data.text, /Transcript/);
  assert.match(header, /2 of the 5 asked for came/);
});

test('read_profile', async () => {
  assert.equal((await run('read_profile', { url: 'x:@NASA' }, 'xProfile')).data.followers, 92015949);
  const company = await run('read_profile', { url: 'https://www.linkedin.com/showcase/microsoft-developers' }, 'linkedinCompany');
  assert.equal(company.data.industry, 'Software Development');
});

test('list_posts reads the videos of a channel', async () => {
  const { data, asked } = await run('list_posts', { url: 'youtube:@NASA', limit: 2 }, 'youtubePosts');
  assert.deepEqual(asked, ['https://www.youtube.com/@NASA/videos', 2]);
  assert.equal(data.account, 'NASA');
  assert.equal(data.items.length, 2);
  assert.equal(data.items[0].author, undefined);
});

test('read_reviews leaves out who wrote them', async () => {
  const { data, asked } = await run('read_reviews', { url: 'https://www.google.com/maps?cid=10222232094831998944', sort: 'lowest', limit: 2 }, 'mapsReviews');
  assert.equal(asked[0], 'https://www.google.com/maps?cid=10222232094831998944&sort=lowest');
  assert.equal(data.place.name, 'Eiffel Tower');
  assert.deepEqual(data.items, [
    { rating: 1, created_at: '2026-12-12T19:29:32Z', text: 'Long queue.', owner_reply: 'We are sorry.' },
    { rating: 2, created_at: '2026-12-12T19:29:32Z' },
  ]);
});

test('a failure says what to do next', async () => {
  /** @type {[string, object, string, RegExp][]} */
  const cases = [
    ['read_profile', { url: 'linkedin:company/the-lego-group' }, 'linkedinRefused', /company's website/],
    ['read_profile', { url: 'x:@zznotauser9q8w' }, 'xMissing', /check the link in a browser/],
    ['read_profile', { url: 'youtube:@zz-not-a-channel-9q8w7' }, 'youtubeMissing', /check the link in a browser/],
    // An error page has a title too, and an answer about another post is no answer.
    ['read_profile', { url: 'x:@nasa' }, 'errorPage', /check the link in a browser/],
    ['read_reviews', { url: 'https://www.google.com/maps?cid=1' }, 'errorPage', /check the link in a browser/],
    ['read_post', { url: 'https://x.com/NASA/status/1' }, 'xPost', /Nothing public was found/],
    ['read_post', { url: 'x:@nasa' }, 'xProfile', /call read_profile, or list_posts/],
    ['list_posts', { url: 'x:@nasa' }, 'xProfile', /read_post/],
    ['read_post', { url: 'https://youtu.be/rM0njdphTL8', comments: 500 }, 'youtubePost', /from 0 to 50/],
    ['read_post', { urls: ['https://youtu.be/rM0njdphTL8'] }, 'youtubePost', /no parameter "urls".*It takes url, comments/],
    ['read_reviews', {}, 'mapsReviews', /needs "url"/],
    ['search_posts', { query: 'nasa' }, 'xPost', /The tools are read_post/],
  ];
  for (const [name, args, answer, message] of cases) await assert.rejects(run(name, args, answer), { message }, JSON.stringify(args));
});
