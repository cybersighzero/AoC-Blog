# Notes to self

Hella scattered Dev notes for **THE DEAD LOG**, a static site with no build step. Everything below is how to run it, add days, tweak decorations and update progress.

### make it pretty later; ik it is hella scattered rn :')

## Contents

- [Running locally](#running-locally)
- [Adding a new day](#adding-a-new-day)
- [Writing a day](#writing-a-day)
- [Updating progress](#updating-progress)
- [Decorations](#decorations)
- [Position, tilt and animation](#position-tilt-and-animation)
- [Extra assets](#extra-assets)

---

## Running locally

Serve the folder over HTTP and open `/`:

```bash
python3 -m http.server
```

Day pages live at `/day/01/`, `/day/02/` and so on.

## Adding a new day

1. Copy `day/02/` to `day/03/`.
2. Add `css/day-03.css` for the day's colour theme.
3. On the **previous** day's page (Day 02), set these attributes on `<body>`:
   - `data-next`
   - `data-next-bg`
   - `data-next-label`
4. Update the nav link on the previous day's page so it points to the new day.

## Writing a day

Days 03-24 already exist as **placeholder pages**. Each has:

- its own colour theme in `css/day-NN.css`
- randomised decor set up in `day/NN/index.html`

When you write a day, replace the placeholder article inside `<article>` and leave the rest as it is.

## Updating progress

Edit `js/tickets.js`:

| Variable | Meaning |
| --- | --- |
| `done` | Days finished |
| `ticketsHave` | Room tickets collected so far |
| `ticketsTotal` | Total room tickets available |

This updates the tombstones on the landing page and the ticket counter in the nav.

## Decorations

Every decoration is an `<img class="decor">` that uses a file in `assets/decor/`.

To change one, either:

- overwrite the file in `assets/decor/` (keep the same name), or
- change the `src` on the `<img>`.

## Position, tilt and animation

Positioning is **inline** on each decoration. Use these:

| Property | Controls |
| --- | --- |
| `top` / `left` / `right` / `bottom` | Position |
| `width` | Size |
| `--r` | Rotation (tilt) |
| `--z` | Stacking order (z-index) |
| `--d` | Fade-in delay |
| `--t` | Animation speed |

## Extra assets

Images that aren't part of the standard decor set:

| File | Notes |
| --- | --- |
| `skeleton-santa-bloodrain.png` | Skeleton Santa, blood-rain variant |
| `broken-umbrella.png` | Rough placeholder |
| `hero-graveyard.png` | Landing page hero |
| `hero-graveyard-bloodrain.png` | Day 01 hero |