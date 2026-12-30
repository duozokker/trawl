# A brief on a company

Claude Code with the Trawl Local plugin and its skill `competitor-watch`, 30 December 2026. `[…]` marks a cut.

## Asked

> Brief me on Duolingo: what is the company pushing right now? LinkedIn is company/duolingo, YouTube and TikTok are @duolingo.

## Calls

- `read_profile {"url":"linkedin:company/duolingo"}`
  1 profile · linkedin · read on this computer in 1.0 s
- `list_posts {"url":"youtube:@duolingo","limit":15}`
  15 videos · youtube · read on this computer in 1.1 s
- `list_posts {"url":"tiktok:@duolingo","limit":15}`
  15 videos · tiktok · read on this computer in 1.5 s
- `read_profile {"url":"youtube:@duolingo"}`
  1 profile · youtube · read on this computer in 0.5 s
- `read_profile {"url":"tiktok:@duolingo"}`
  1 profile · tiktok · read on this computer in 0.8 s
- `read_post {"url":"https://www.tiktok.com/@duolingo/video/7724908160326110478","comments":15}`
  1 post, 15 comments · tiktok · read on this computer in 0.7 s
- `read_post {"url":"https://www.tiktok.com/@duolingo/video/7724757127364939039"}`
  1 post · tiktok · read on this computer in 0.6 s
- `read_profile {"url":"x:@duolingo"}`
  1 profile · x · read on this computer in 0.3 s

The start of what one of them returned:

```json
{
  "url": "https://www.linkedin.com/company/duolingo",
  "kind": "company",
  "name": "Duolingo",
  "handle": "duolingo",
  "headline": "Duolingo is the world's most popular way to learn a language.",
  "description": "Duolingo is the most downloaded education app in the history of the App Store.\n\nOur mission is to develop the best educa[…]",
  "followers": 913194,
  "industry": "Higher Education",
  "employees": 3552,
  "founded": "2011",
  "location": "Pittsburgh, PA",
  "website": "https://www.duolingo.com/"
}
```

## Answer

### Duolingo brief, 30 December 2026

Duolingo is a Pittsburgh-based learning app company with 18.7M followers on TikTok, 7.2M subscribers on YouTube, 1.05M followers on X and 913K on LinkedIn (about 3,550 employees shown there).

**Right now, its TikTok is pushing Duo-the-owl character comedy tied to lessons, plus a tie-in with Marvel's *Avengers: Doomsday*.** The biggest recent hits are very short character clips, not the Marvel ones.

### New in the last 7 days (TikTok)

| Date | Video | Views so far |
|---|---|---|
| Dec 30 | ["doomsday lesson #1"](https://www.tiktok.com/@duolingo/video/7724908160326110478): Doctor Duo promoting the film | 20.8K (hours old) |
| Dec 29 | ["Duo Shi says to do ni de Chinese lesson"](https://www.tiktok.com/@duolingo/video/7724757127364939039): a nudge to do your Chinese lesson | 137.7K (about a day old) |

### What did better

The median of the last 15 TikToks is about 340K views. Two stand far above it:

- [**"in da classroom monday thru tsundere"**](https://www.tiktok.com/@duolingo/video/7715188932283059486) (Dec 3, 7 seconds): 4.4M views and 247K shares
- [**"no hamburguesa until you do your lesson"**](https://www.tiktok.com/@duolingo/video/7719551936734694670) (Dec 15, 9 seconds): 3.9M views and 53K shares

[…]

The Marvel tie-in was mixed: the [Dec 14 teaser](https://www.tiktok.com/@duolingo/video/7719257115252018463) got 548K views, but the [Dec 18 release-day post](https://www.tiktok.com/@duolingo/video/7720725787279740190) got only 116K.

### YouTube

The newest videos returned are two months old or more:

- **Oct 23:** [DuoTV, the DuoMart series](https://www.youtube.com/watch?v=YP2KYQZUkWY), 755K views
- **Oct 10:** [a learner story answering "does Duolingo work?"](https://www.youtube.com/watch?v=Lklo2jo83Ig), 41K views
- **Sep 9:** [a fashion collection for New York Fashion Week](https://www.youtube.com/watch?v=4zjjvM9TMjQ), 107K views

### Openings and threats

These assume you compete with Duolingo for learners or attention.

- **Threat:** it can get millions of views from a clip under 10 seconds built on its own mascot. Matching that takes a recognisable character more than a big production.
- **Opening:** its learner story on whether the app works drew far fewer views than DuoTV. Proof of real learning results may be a place to stand out, though one video is thin evidence.

**Not read:** LinkedIn posts, X posts and job ads, which need Trawl Cloud (not connected here). The YouTube list may also leave out Shorts, so don't take it to mean the channel has been silent since October.
