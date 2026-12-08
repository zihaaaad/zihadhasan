# zihadhasan — project status

Last updated: 2026-09-21.

## What this project is

Personal platform and portfolio site. Next.js 15, React 19, Radix UI, GSAP, EmailJS, Firebase.

## Status: pushed and live

Commit `496c665` — `content: refresh the cached GitHub repository list`.

`src/data/github-repos.json` was refreshed: VerifEye added, `updated_at` timestamps brought up to 2026-09-20.

### Verified before committing

- **23 entries, none marked private.**
- Every entry cross-checked by name against the live `gh repo list` output to confirm no repository that is private on
  GitHub was listed on the public site. No leaks.

This check matters because the file carries a `private` field and is rendered publicly — a stale or mislabelled entry would
advertise a private repo's name and description to anyone visiting the portfolio.

## Next recommended task

1. ~~Push.~~ Done — pushed 2026-09-21 (`10b91ad..496c665`), verified against the remote.
2. Spot-check the `homepage` URLs actually resolve. Dead demo links on a portfolio read worse than no link.
3. Consider removing the manual step entirely — fetch at build time, or add a scheduled job. Today the list goes stale
   silently, and nothing signals that it no longer matches GitHub. This commit exists only because it drifted.

## Important decisions already made

- The repository list is **committed data, not a runtime API call** — keeps the site fast and dodges GitHub rate limits, at
  the cost of manual refreshes.
- Portfolio copy should match verified facts (established by the preceding commit). The same standard applies to these
  descriptions.

## Repository

- Remote: `https://github.com/zihaaaad/zihadhasan` (public), branch `main`, level with origin
- 99 commits since 2025-12-20

## Known limitations

- Some of this repo's early history is attributed to `dhak0101.me@gmail.com` and `xroot@localhost.localdomain` rather than
  your primary address, so those commits do not appear on your GitHub contribution graph. Adding the addresses under GitHub
  Settings → Emails reclaims them without rewriting history.
- `.next/` was cleared on 2026-09-20 to reclaim space. It regenerates on the next build.
