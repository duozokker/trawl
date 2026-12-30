# Trawl Local

Trawl Local is an MCP server that lets Claude, Codex, Cursor and other assistants read public pages of X, TikTok, YouTube,
LinkedIn companies and Google Maps. It runs on your own computer and needs no account and no API key.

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
computer filled in. Both ways need Node.js 22 or newer, and get a 20 MB program, Sonde, whose checksum is verified. [More about setup](docs/setup.md)

Then ask:

> What do visitors of the Eiffel Tower complain about most? https://www.google.com/maps?cid=10222232094831998944

## What came back

Claude Code made one call, `read_reviews` with the 50 lowest reviews, which took 4.1 seconds. The start of its answer:

> **Queues are the most common complaint.** I read 50 of the lowest-rated Google Maps reviews, all one-star, written between
> 2017 and 2026. […]
>
> 1. **Waiting in line (about 20 of 50).** People describe separate queues for security, tickets, each lift and the summit. […]
> 2. **Scammers and street sellers around the tower (about a dozen).** […]
> 3. **Price and commercialisation (about 10).** […]

The whole answer, and two more: [reviews of a place](examples/reviews.md), [a brief on a company](examples/company-brief.md),
[what works on a channel](examples/channel-ideas.md).

After the second way you can also use it without an assistant: `~/.local/bin/trawl-local https://x.com/NASA`

## Local and Cloud

[Trawl Cloud](https://trawlmcp.com) is our hosted service, with a small free plan and paid plans. It reads what Trawl Local does not.

| | Trawl Local | Trawl Cloud |
|---|---|---|
| One X post or X account | Yes | Yes |
| TikTok: video, comments, account, its newest videos | Yes | Yes |
| YouTube: video, channel, its newest videos | Yes | Yes |
| YouTube transcripts | Only if YouTube gives them to your connection. Our test server got none | Yes |
| LinkedIn company page | Yes | Yes |
| Google Maps reviews of a place | Yes | Yes |
| Posts of an X account or a LinkedIn company | No | Yes |
| Comments on X and YouTube | No | Yes |
| Reddit, Instagram, LinkedIn people and posts | No | Yes |
| Search for posts, jobs and places | No | Yes |
| Many reads in a row | Platforms slow down your address | Reads run on our servers |
| Account | None | Needed |
| Price | Free, MIT license | Free plan, then [paid plans](https://trawlmcp.com/pricing) |

If you ask for something in the lower half, the tool says so and tells your assistant once how to connect the cloud. Everything
else keeps working without it.

## The tools

| Tool | Reads | Options |
|---|---|---|
| `read_post` | one X post, TikTok video or YouTube video | `comments` (TikTok, up to 50), `text_chars` |
| `read_profile` | one X or TikTok account, YouTube channel or LinkedIn company | |
| `list_posts` | the newest videos of a TikTok account or YouTube channel | `limit` (up to 50), `text_chars` |
| `read_reviews` | a Google Maps place and its reviews | `sort` (`new`, `lowest`, `highest`), `limit` (up to 50), `text_chars` |

Each takes a `url`: a link, or a short form such as `x:@nasa`, `tiktok:@nasa`, `youtube:@nasa` or `linkedin:company/nasa`.

## How it works

Your assistant starts `trawl-local` and talks to it over stdio. For each question it runs
[Sonde](https://github.com/duozokker/sonde), an open source page reader, which asks the platform for the public page as a visitor
would. Trawl Local turns the answer into a short record and marks it as untrusted content. It has no dependencies, about 550
lines of JavaScript, and sends nothing to us.

Sonde can read more kinds of pages than these four tools offer. If you like the terminal, use it directly.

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
- Trawl is not affiliated with any of these platforms.

If Trawl Local helped you, a star helps others find it.

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [MIT license](LICENSE)
