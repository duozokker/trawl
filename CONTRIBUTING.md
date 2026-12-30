# Contributing

```sh
npm ci --ignore-scripts
npm run typecheck
npm test            # offline, with recorded answers
npm run test:live   # reads one real page per job, about 10 seconds
```

- The code is JavaScript with types in comments, and has no runtime dependencies. Please keep both.
- When a platform changes, run `npm run test:live` first. If `sonde scrape --json <link>` is wrong too, the bug belongs in
  [Sonde](https://github.com/duozokker/sonde).
- To take a new Sonde release, change the version and the three SHA-256 values in `src/sonde.js`, then run the live test.
- Fixtures and examples use company or product accounts, never private people.
