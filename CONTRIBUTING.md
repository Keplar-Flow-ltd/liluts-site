# Contributing to liluts

Thanks for wanting to build a little, useful thing with us. This guide gets you from `git clone` to your first merged PR.

## The 7 principles

1. **Ship over sermon.** Every PR ends with code, not a manifesto.
2. **Small over scaling.** We praise the 200-line tool. We distrust the platform pitch.
3. **Human over hype.** When a tool saves someone 4 hours, we name the human and the hours — not the "revolutionary AI capability."
4. **Frugal over flashy.** We brag about cost: "Runs on a Raspberry Pi." "$0/month." "200 lines."
5. **Tethered to the world.** Every tool is tagged to an SDG. Every case study names a place and a person.
6. **Open by default.** MIT license. Public roadmap. Open RFCs. No "open core" ambiguity.
7. **The echo is reputational, not transactional.** liluts is the public-facing echo of Keplar Flow Limited's Decent Work Initiative. We don't sell. We ship.

## The contributor ladder

| Role | How you get it | What you can do |
|------|---------------|-----------------|
| Visitor | Join the Discord | Read public channels |
| Verified | Pass the verification gate (GitHub handle + 1-line intro) | Post in all public channels |
| Contributor | Merge 1+ PR to a liluts repo | Post in #code-review, submit case studies, join hackathons |
| Maintainer | Merge 5+ PRs, review 3+ PRs from others. Nominated by existing maintainers. | Approve PRs, lead Build-Alongs, vote on RFCs |
| Council | Elected annually by the contributor body. 5 seats. | Set roadmap, ratify governance, represent liluts externally |

## Your first PR

1. **Find an issue.** Look for issues tagged `good-first-issue` or `help-wanted`. Or fix a typo — we merge typo fixes.
2. **Fork and clone.** `git clone https://github.com/<your-username>/<repo>.git`
3. **Branch.** `git checkout -b fix/short-description`
4. **Make the change.** Keep it small. One PR per concern.
5. **Test.** If the repo has a test suite, run it. If not, manually verify your change.
6. **Commit.** Use [conventional commits](https://www.conventionalcommits.org/): `fix: correct EXIF rotation in scribe`, `feat: add Yoruba OCR support`, `docs: clarify install steps`.
7. **Push and open a PR.** Fill in the PR template. Link the issue you're fixing.
8. **Review.** A maintainer will review within 72 hours. Address feedback. Be kind.

## What we merge

- Bug fixes (with reproduction steps)
- New features that keep the tool under ~2,500 LOC and $0/month
- Documentation improvements
- Case studies (in `liluts-rfcs/case-studies/`)
- Translations (especially Yoruba, Hausa, Igbo, Spanish)

## What we don't merge

- Anything that adds a recurring monthly cost
- Anything that breaks the MIT license
- Anything that pitches Keplar Flow products (the echo is reputational, not transactional)
- Anything that tracks users without consent

## The RFC process

New tools, breaking changes, and governance changes start as RFCs in [liluts-rfcs](https://github.com/Keplar-Flow-ltd/liluts-rfcs). RFCs that earn 5+ contributor endorsements move to implementation. Read [liluts-rfcs/README.md](https://github.com/Keplar-Flow-ltd/liluts-rfcs) for the full process.

## Code of Conduct

Read [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md). The short version: no harassment, no doxxing, no self-promotion without disclosure, no AI-generated spam. Disagreements are welcome. Personal attacks are not.

## License

By contributing, you agree that your contributions are licensed under the MIT license.

---

Questions? Ask in [Discord](https://discord.gg/liluts) in the #code-review channel. We're friendly.

liluts.xyz · MIT licensed · SDG 1 · 4 · 8 · 9
