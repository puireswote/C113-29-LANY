# private playlist — birthday site

Matches the layout/structure of the reference build (nav bar, side-A/side-B
player card, orbit number section, expandable tracklist, camera roll,
lyrics quote, side B list), with the player's artwork swapped for a
spinning vinyl and a persistent minimized mini-player added.

Everything personal lives in **`config.js`**. You shouldn't need to touch
`index.html`, `style.css`, or `script.js` for basic personalization.

## Quick start
1. Open the folder in a browser (double-click `index.html`), or serve it
   with any static server.
2. Unlocking is now a tap, not a password — see "Thumbprint lock" below.
3. Drop your background image at `assets/ocean-bg.jpg` (or update
   `CONFIG.oceanBg` to point wherever you put it) — see "Deep ocean
   background" below for the size that works best.

## New in this version
- **No more floating scroll button** — the site just scrolls normally now.
- **Deep ocean background** — one image spans the *entire* page height
  behind all sections (instead of each section having its own solid
  color), so scrolling down visually feels like sinking deeper. Details
  below.
- **Thumbprint heart lock** — replaces the password/PIN gate. Two
  thumbprints form a heart; the left one is already "pressed" (solid),
  and tapping the right one presses it in too, completing the heart and
  unlocking the site.
- **Vinyl player art** — the hero player's center art is a spinning vinyl
  record instead of a static photo-in-ring.
- **Minimized mini-player** — bottom-left floating pill with a spinning
  mini vinyl, equalizer bars, and a play/pause button, mirroring the main
  player's state.

### Deep ocean background — what size to make the image
The background isn't fixed to the screen — it's stretched across the
**whole scrollable height of the page** (script.js measures this on load
and resize), so as you scroll, the browser naturally reveals a lower
slice of the image. That's what creates the "getting deeper" feeling —
you don't need the image to be some exact pixel height that magically
matches the page, because it gets stretched with `background-size: 100%
100%` to whatever height the page ends up being.

What actually matters:
- **Make it tall/portrait**, not a normal landscape photo — something
  like a **1080×4000 to 1200×6000 px** JPG works well (roughly a 1:4 to
  1:5 ratio). Since sections are ~9 full screens tall in total, this
  keeps resolution reasonable without a huge file.
- **Design it as a gradient/scene that reads top → bottom**: bright,
  shallow turquoise water (with maybe light rays) near the top, easing
  into a darker mid-blue, ending in a near-black abyss at the bottom.
  Because it's being stretched to fit, it should be a smooth
  transition/illustration rather than a busy photo with fixed subjects
  (like fish or rocks) — those would look stretched/distorted.
- Keep the file under ~2–3MB (export as a compressed JPG) so it loads
  fast.
- There's also an optional `#depthOverlay` layer in the code — a fixed
  dark gradient whose opacity increases the further you scroll — layered
  on top of your image for extra "getting darker/heavier" mood, even if
  your image doesn't fade all the way to black on its own. If you'd
  rather the image alone carry the effect, delete the `#depthOverlay` div
  in `index.html`, its CSS rule, and the `setupDepthOverlay()` call in
  `script.js`.

### Thumbprint heart lock
No password to remember or share — the visitor just taps the right
thumbprint once. If you want to change the "waiting" hint text or the
"matched" text, edit `#gateHint` content in `index.html` / `script.js`'s
`setupGate()`.

## What to replace in `config.js`
- `oceanBg` — path to your deep-ocean background image (see above).
- `finalVisual` — optional path to your own drowning-girl/vector illustration
  for the ending section. Leave `""` to keep the built-in inline SVG figure.
- `birthdayNumber`, `orbitDate`, `letterDate`.
- `heroTag`, `songTitle`, `artist`, `audioSrc`, `totalDuration`.
- `coverArt` — the hero player's vinyl-center artwork. This is your album
  cover — a **square image, ideally 500×500px or larger** (JPG/PNG), since
  it gets cropped into a circle. `birthdayPhoto` is the printed photo-strip
  image.
- `tracks[]` — each needs `no`, `title`, `album`, `duration`, `photo`, `why`
  (the personal note shown when a track is opened).
- `photos[]` — camera-roll collage: image path, caption, size
  (`sm` / `md` / `lg`), rotation angle.
- `sideB[]` — the "little things I love about you" list.

The letter body, birthday headline copy, orbit section copy, and the lyric
quote text live directly in `index.html` (search for `DEAR YOU,`,
`birthday__title`, `orbit__title`, `lyrics__quote-text`) since they're
one-off paragraphs rather than repeatable list data.

**Note on lyrics:** real LANY lyrics are copyrighted, so the quote in the
lyrics section is an original line, not an actual excerpt. Swap it for your
own words, or add real lyrics yourself if you have the rights/license to.

## Notes
- All images are placeholder gradient SVGs in `assets/` so the site works
  fully offline out of the box.
- Responsive breakpoints are tuned at 1024px, 768px, and 360px.
- Motion respects `prefers-reduced-motion`.
- Fonts (Fraunces / Inter / Space Mono) and GSAP load from CDNs — an
  internet connection is needed for those, everything else is local.
