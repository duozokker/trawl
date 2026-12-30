# Security

Report a vulnerability privately: open the repository's **Security** tab and choose **Report a vulnerability**.
Please do not open a public issue for it.

What Trawl Local does on your computer:

- It requests pages of X, TikTok, YouTube, LinkedIn and Google Maps, and nothing else. A link to any other host is refused
  before a request is made.
- It never signs in, reads no cookies and starts no browser.
- It downloads one program, [Sonde](https://github.com/duozokker/sonde), from its GitHub release. The version and its SHA-256
  are fixed in [src/sonde.js](src/sonde.js); a download that differs is not installed.
- It sends no usage data. Nothing you read goes to Trawl.
- It writes only to `~/.local/share/trawl-local`. The installer also writes `~/.local/bin/trawl-local`.

What a page says is written by strangers and can try to give your assistant orders. Every answer is marked `UNTRUSTED`, but a
mark is no wall: keep approvals on for tools that write, send or delete.
