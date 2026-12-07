# 💀 THE DEAD LOG

**My on-call log for TryHackMe's [Advent of Cyber 2026](https://tryhackme.com/adventofcyber26).**

24 days. 24 challenges. One empty town called Wareville, and one person who stayed.

🔗 **Live site:** [aocblog.vercel.app](https://aocblog.vercel.app)

> Unofficial fan blog. Not affiliated with TryHackMe. Go play the rooms at [tryhackme.com](https://tryhackme.com).

---

## What is this?

Everyone in Wareville took December off. I didn't.

Advent of Cyber is TryHackMe's free, beginner-friendly cyber security event: a new hands-on room unlocks every day from **1 to 24 December 2026 at 4PM GMT**. This blog is my daily write-up of each room, wrapped in a spooky-Christmas graveyard theme.

- 📅 One page per day, from Day 01 to Day 24
- 🪦 A landing page "graveyard" where every day is a tombstone
- 🎟️ A ticket counter that tracks how many rooms I've finished
- 🎄 A different colour theme and set of decorations for each day

## Preview

![The Dead Log landing page](assets/preview.png)

## Run it locally

It's a plain static site: no framework, no build step, no dependencies. Just serve the folder over HTTP.

```bash
git clone https://github.com/cybersighzero/AoC-Blog.git
cd AoC-Blog
python3 -m http.server
```

Then open <http://localhost:8000>. Day pages live at `/day/01/`, `/day/02/` and so on. (no IDOR, really sorry fam(˃̣̣̥ᯅ˂̣̣̥))

> Opening `index.html` directly with `file://` can break paths and scripts, so use a local server.

## Project structure

```
AoC-Blog/
├── index.html      # landing page (the graveyard)
├── day/            # one folder per day: day/01/, day/02/, ... day/24/
├── css/            # shared styles + one theme file per day (day-NN.css)
├── js/             # site scripts, including tickets.js (progress tracking)
├── assets/         # images, including assets/decor/ for decorations
├── README.md
└── notestoself.md  # my original dev notes (how to add days, tweak decor, etc.)
```

## Deployment

Hosted on [Vercel](https://aocblog.vercel.app) as a static site. Pushing to `main` redeploys it.

## Notes to self

The nitty-gritty of how this site works (adding a new day, changing decorations, updating progress) lives in [`notestoself.md`](./notestoself.md).

## Credits

- **Advent of Cyber 2026** by [TryHackMe](https://tryhackme.com). All room content and challenges belong to them.
- Written and built by [@cybersighzero](https://github.com/cybersighzero).

---

*They all left y'all. Merry Christmas, indeed!!! (╥﹏╥)* 
