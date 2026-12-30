# What works on a channel

Claude Code with Trawl Local and its skill `content-research`, 30 December 2026. `[…]` marks a cut.

## Asked

> What works on NASA's YouTube channel? Give me three video ideas for a small science museum.

## Calls

- `list_posts {"url":"youtube:@nasa","limit":50}`
  50 videos · youtube · read on this computer in 4.8 s
- `read_post {"url":"https://www.youtube.com/watch?v=LHUvedAssyE"}`
  1 post · youtube · read on this computer in 0.7 s · YouTube gave this connection no transcript
- `read_post {"url":"https://www.youtube.com/watch?v=224QFgY9PTM"}`
  1 post · youtube · read on this computer in 0.6 s · YouTube gave this connection no transcript
- `read_post {"url":"https://www.youtube.com/watch?v=Zezt6EsG9WE"}`
  1 post · youtube · read on this computer in 0.6 s · YouTube gave this connection no transcript
- `read_post {"url":"https://www.youtube.com/watch?v=Lbnb_HZP9io"}`
  1 post · youtube · read on this computer in 0.8 s · YouTube gave this connection no transcript
- `read_post {"url":"https://www.youtube.com/watch?v=IfRqrrBbT-Y"}`
  1 post · youtube · read on this computer in 0.5 s · YouTube gave this connection no transcript

The start of what one of them returned:

```json
{
  "account": "NASA",
  "items": [
    {
      "url": "https://www.youtube.com/watch?v=rM0njdphTL8",
      "kind": "video",
      "title": "Artemis Accords: Building a Moon Base",
      "created_at": "2026-12-28T21:03:12Z",
      "text": "40% of the world’s nations have signed the Artemis Accords, the first set of practical principles aimed at enhancing tra[…]",
      "views": 100854,
      "likes": 2477,
      "duration_s": 130
    }
  ]
}
```

## Answer

On NASA's YouTube channel, the biggest recent videos offer a **mystery to solve, a human feeling or a big mission moment**. I looked at the newest 50 videos (April to December 2026), where the middle one has about 220,000 views.

| Video | Views | Length | How its description or title opens |
|---|---|---|---|
| [The Europa Concept (documentary)](https://www.youtube.com/watch?v=Lbnb_HZP9io) | 2.18M | 63 min | "What mysteries lie within Jupiter's moon, Europa?" |
| [The Europa Concept (trailer)](https://www.youtube.com/watch?v=224QFgY9PTM) | 1.77M | 1.5 min | "What mysteries await on Europa?" |
| [Moon Joy](https://www.youtube.com/watch?v=LHUvedAssyE) | 1.53M | 1.5 min | "…four people (and one Moon Mascot) began a journey around the Moon" |
| [Moon Base: rovers update](https://www.youtube.com/watch?v=Zezt6EsG9WE) | 1.10M | 9 min | "There's a lot of ground to cover when you're building a Moon Base." |
| [Artemis II mission complete](https://www.youtube.com/watch?v=IfRqrrBbT-Y) | 1.01M | 3.5 min | "Artemis II Moon Mission Complete!" |

**The pattern:** length doesn't seem to decide it. The topic is concrete: a place, a machine or people doing something. Institutional videos did much worse, such as [America's 250th](https://www.youtube.com/watch?v=Lxr-NaO7Who) (26,000) and [the crew's Capitol visit](https://www.youtube.com/watch?v=udEBWcciYiY) (43,000).

### Three ideas for your museum

1. **The question inside one object** (learns from Europa)
   - **First line:** "This rock is older than every living thing on Earth. So how do we know its age?"
   - Use a meteorite, fossil or whatever you really have, and adjust the line to be true of it. Answer it on camera in 60 to 90 seconds.

2. **The thing we didn't plan for** (learns from Moon Joy)
   - **First line:** "We tested this exhibit for weeks. We didn't test for this reaction."
   - Cut together real visitor reactions, using only an exhibit where the line is true. Get consent first, from a parent or guardian for children.

3. **We're building something** (learns from the rovers update)
   - **First line:** "We're building a new exhibit, and right now it doesn't work."
   - Show the prototype, the problem and the person fixing it, then post follow-ups.

**Limits:** YouTube gave no transcripts, so I haven't seen or heard how these videos open on screen. NASA's audience, news events and promotion also drive these numbers, so don't expect the same scale. Compare each of your videos with your own usual views.

If you tell me what's in your collection, I can write one of these as a full script.
