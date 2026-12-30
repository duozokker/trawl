// Reads one real page per job and prints what came: npm run test:live
import { callTool } from '../src/tools.js';

/** @type {[string, Record<string, unknown>, (data: any) => unknown][]} */
const READS = [
  ['read_post', { url: 'https://x.com/NASA/status/2138009661886365950' }, (data) => data.text && data.likes > 0],
  ['read_profile', { url: 'x:@NASA' }, (data) => data.followers > 1e6],
  ['read_profile', { url: 'tiktok:@duolingo' }, (data) => data.followers > 1e6],
  ['list_posts', { url: 'tiktok:@duolingo', limit: 5 }, (data) => data.items.length === 5 && data.items[0].views > 0],
  ['read_post', { url: 'https://www.tiktok.com/@duolingo/video/7724908160326110478', comments: 5 }, (data) => data.comments_read.length === 5],
  ['read_post', { url: 'https://www.youtube.com/watch?v=rM0njdphTL8' }, (data) => data.title && data.views > 0],
  ['read_profile', { url: 'youtube:@NASA' }, (data) => data.followers > 1e6],
  ['list_posts', { url: 'youtube:@NASA', limit: 5 }, (data) => data.items.length === 5 && data.items[0].title],
  ['read_profile', { url: 'linkedin:company/lego-group' }, (data) => data.industry && data.followers > 1e5],
  ['read_reviews', { url: 'https://www.google.com/maps?cid=10222232094831998944', limit: 5 }, (data) => data.place.address && data.items.length === 5],
  ['read_reviews', { url: 'https://www.google.com/maps?cid=10222232094831998944', sort: 'lowest', limit: 5 }, (data) => data.items.every((/** @type {any} */ item) => item.rating <= 2)],
];

await Promise.all(READS.map(async ([name, args, ok]) => {
  const result = await callTool(name, args).then(({ header, data }) => (ok(data) ? `ok    ${header}` : `WRONG ${JSON.stringify(data)}`), (error) => `FAIL  ${error.message}`);
  if (!result.startsWith('ok')) process.exitCode = 1;
  console.log(`${result}   ${name} ${JSON.stringify(args)}`);
}));
