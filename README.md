<p align="center">
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/media/banner-phone-dark.webp">
  <source media="(max-width: 600px)" srcset="docs/media/banner-phone-light.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/banner-dark.webp">
  <img src="docs/media/banner-light.webp" alt="Trawl Local. No account. No API key. A pixel art trawler pulls its net past a lighthouse." width="100%">
</picture>
</p>

<h1 align="center">Public social pages for your AI assistant</h1>

<p align="center">
  Trawl Local is an MCP server on your own computer. With it, Claude, Codex, Cursor and other assistants
  read public pages of X, TikTok, YouTube, LinkedIn companies and Google Maps.
</p>

<p align="center">
  <a href="https://github.com/duozokker/trawl/actions/workflows/ci.yml"><img src="https://github.com/duozokker/trawl/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-1f3fff" alt="License: MIT"></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/Node.js-22_or_newer-1f3fff" alt="Node.js 22 or newer"></a>
  <a href="docs/setup.md"><img src="https://img.shields.io/badge/runs_on-Linux_and_macOS-1f3fff" alt="Runs on Linux and macOS"></a>
</p>

<p align="center">
  <a href="#start">Start</a> ·
  <a href="#what-came-back">Example</a> ·
  <a href="#the-tools">Tools</a> ·
  <a href="#local-and-cloud">Local and Cloud</a> ·
  <a href="#limits-and-fair-use">Limits</a> ·
  <a href="docs/setup.md">Setup</a>
</p>

<p align="center">
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/media/strip-phone-dark.webp">
  <source media="(max-width: 600px)" srcset="docs/media/strip-phone-light.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/strip-dark.webp">
  <img src="docs/media/strip-light.webp" alt="Reads X: one post or account. TikTok: videos and comments. YouTube: videos and channels. LinkedIn: company pages. Google Maps: reviews of a place. Works in Claude Code, Codex, Cursor and Claude Desktop." width="100%">
</picture>
</p>

## Start

**Claude Code**, the server and four skills:

```sh
claude plugin marketplace add duozokker/trawl
claude plugin install trawl-local@trawl
```

**Any other assistant**, on Linux and macOS:

```sh
curl -fsSL https://raw.githubusercontent.com/duozokker/trawl/main/install.sh | sh
```

This reads a first page and prints what to paste into Codex, Cursor, Claude Desktop or Claude Code, with the paths of your
computer filled in. On Windows, use WSL 2.

Both ways need Node.js 22 or newer. The first start downloads a 20 MB open source page reader and verifies its checksum.
[More about setup](docs/setup.md)

Then ask:

```text
What do visitors of the Eiffel Tower complain about most?
https://www.google.com/maps?cid=10222232094831998944
```

## What came back

<p align="center">
<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/media/loop-phone-dark-still.webp">
  <source media="(prefers-reduced-motion: reduce) and (max-width: 600px)" srcset="docs/media/loop-phone-light-still.webp">
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="docs/media/loop-dark-still.webp">
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/media/loop-light-still.webp">
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/media/loop-phone-dark.webp">
  <source media="(max-width: 600px)" srcset="docs/media/loop-phone-light.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/loop-dark.webp">
  <img src="docs/media/loop-light.webp" alt="Claude Code gets the question: What do visitors of the Eiffel Tower complain about most? It calls read_reviews with sort lowest and limit 50, and gets 50 reviews in 4.1 seconds. The answer: Queues are the most common complaint. Waiting in line, about 20. Scammers and street sellers, about 12. Price and commercialisation, about 10. Dirt and upkeep, about 10. Staff and organisation, about 10." width="100%">
</picture>
</p>

Claude Code made one call, `read_reviews` with the 50 lowest reviews. The counts are its own rough tally, and one review can raise
several issues.

The whole answer, and two more: [reviews of a place](examples/reviews.md) · [a brief on a company](examples/company-brief.md) ·
[what works on a channel](examples/channel-ideas.md)

After the second way you can also use it without an assistant:

```sh
~/.local/bin/trawl-local https://x.com/NASA
```

## The tools

| Tool | Reads | Options |
|---|---|---|
| `read_post` | one X post, TikTok video or YouTube video | `comments` (TikTok, up to 50), `text_chars` |
| `read_profile` | one X or TikTok account, YouTube channel or LinkedIn company | |
| `list_posts` | the newest videos of a TikTok account or YouTube channel | `limit` (up to 50), `text_chars` |
| `read_reviews` | a Google Maps place and its reviews | `sort` (`new`, `lowest`, `highest`), `limit` (up to 50), `text_chars` |

Each takes a `url`: a link, or a short form such as `x:@nasa`, `tiktok:@nasa`, `youtube:@nasa` or `linkedin:company/nasa`.

## Local and Cloud

[Trawl Cloud](https://trawlmcp.com) is our hosted service, with a small free plan and paid plans. It reads what Trawl Local does not.

| | Trawl Local | Trawl Cloud |
|---|:---:|:---:|
| X: one post, an account | ✓ | ✓ |
| TikTok: a video, its comments, an account and its newest videos | ✓ | ✓ |
| YouTube: a video, a channel and its newest videos | ✓ | ✓ |
| YouTube: transcripts | Not always | ✓ |
| LinkedIn: a company page | ✓ | ✓ |
| Google Maps: the reviews of a place | ✓ | ✓ |
| Posts of an X account or a LinkedIn company | No | ✓ |
| Comments on X and YouTube | No | ✓ |
| Reddit, Instagram, LinkedIn people and posts | No | ✓ |
| Search for posts, jobs and places | No | ✓ |
| Runs on | Your computer | Our servers |
| Account | None | Needed |
| Price | Free, MIT license | Free plan, then [paid plans](https://trawlmcp.com/pricing) |

Trawl Local gets a YouTube transcript only if YouTube gives it to your connection. Our test server got none. And if you read many
pages in a row, the platforms slow down your address.

If you ask for something that only the cloud reads, the tool says so and tells your assistant once how to connect it. Everything
else keeps working without it.

<p align="center">
<a href="https://github.com/duozokker/trawl/raw/media/trawl-cloud-film.mp4"><img src="docs/media/cloud-film.webp" alt="A still from the film with a play sign: Seven platforms. Google Maps, Reddit, Instagram, X, YouTube, TikTok and LinkedIn." width="480"></a>
</p>

<p align="center">
  <a href="https://github.com/duozokker/trawl/raw/media/trawl-cloud-film.mp4">Watch Trawl Cloud in Claude</a>, 40 seconds, with sample data. It downloads as a video file.
</p>

## How it works

Your assistant starts `trawl-local` and talks to it over stdio. For each question, the page reader asks the platform for the public
page as a visitor would. Trawl Local turns the answer into a short record and marks it as untrusted content. It has no
dependencies, fewer than 600 lines of JavaScript, and sends nothing to us.

One run of `npm run test:live` on 30 December 2026, on a server in Germany, read all 11 test pages: X, TikTok, YouTube and
LinkedIn in 0.4 to 2.4 seconds each, Google Maps in 5.6 and 5.9 seconds.

## Limits and fair use

- Public pages only. It never signs in, and reads nothing that needs a login.
- At most 50 items per call and three reads at a time. LinkedIn is the strictest: after about ten companies in a row it refuses
  for a while.
- Platforms change without notice, and then a read can fail until there is a new version. The error says what to do.
- Names of people who comment or review are left out.
- Many platforms restrict automated reading in their terms, and a public profile is still personal data. Read the single pages
  you need, respect the terms, and do not collect data about people. What you read is your responsibility.
- Trawl is not affiliated with any of these platforms. Names and logos are trademarks of their owners.

<p align="center">
  If Trawl Local helped you, a star helps others find it.
</p>

<p align="center">
  <a href="docs/setup.md">Setup</a> · <a href="CONTRIBUTING.md">Contributing</a> · <a href="SECURITY.md">Security</a> · <a href="LICENSE">MIT license</a>
</p>
