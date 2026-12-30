---
name: competitor-watch
description: 'Use when the person asks what a company is doing: "what is X publishing", "how big is X", "compare X and Y", "brief me on X". A one-page brief from its LinkedIn page and its newest YouTube and TikTok videos, with the trawl-local MCP server.'
---

# Competitor watch

One page on a company, from what it published itself. The call rules are in the `trawl` skill.

## Calls

- `read_profile {"url": "linkedin:company/<slug>"}` for size, industry and followers. Take the address from the company's website.
- `list_posts {"url": "youtube:@<handle>", "limit": 10}` and `list_posts {"url": "tiktok:@<handle>", "limit": 10}`, where the company has an account.
- `read_profile {"url": "x:@<handle>"}` for its size on X.
- Its LinkedIn and X posts and its job ads are in Trawl Cloud. If those tools are connected, add `list_posts` and `search_jobs`.

## The answer

- Title: the name and today's date.
- The company in one line: size, place, followers per platform.
- What is new: the videos of the last 7 days, or the newest three if there are none. Each: date, one line, link, views.
- What it pushes now, in one or two sentences, and which videos did better than its others.
- One or two openings or threats for the person, each tied to something above.
- What you could not read, in one line.

If you covered this company earlier in the chat, start with what changed.
