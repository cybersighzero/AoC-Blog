# THE DEAD LOG — static site.

Serve over http (e.g. `python3 -m http.server`) and open /
Current day pages live at /day/01/ and /day/02/.

## Decorations
every one is an <img class="decor"> using a file in assets/decor/ — overwrite the file (same name) or change src.

## Position/tilt are inline: top/left/right/bottom/width and --r (rotation), --z, --d (fade-in delay), --t (animation speed).

## New day: copy day/02/ -> day/03/, add css/day-03.css, set body data-next/data-next-bg/data-next-label on day 02 and the nav link.
