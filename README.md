# Shifat Ahmed — Video Editor Portfolio

An editorial, art-directed one-page portfolio. It opens on two marble
figures — a man and a winged angel — reaching towards each other. As you
scroll, the two statue panels slide apart and the featured film emerges from
between them. Warm ivory paper, near-black ink, a restrained burgundy accent,
Fraunces + Manrope.

No frameworks, no build step. Plain HTML/CSS/JS.

## Structure

```
index.html          the whole page (nav → hero → featured film → work → about → contact)
css/style.css       design system + layout + hero scroll states
js/main.js          hero scroll engine, reveals, parallax, video controls
assets/             images (WebP) + favicon + og image
```

## Replace the sample content

Everything you are meant to edit lives in `index.html` and is marked with
sample notes on the page itself:

- **Featured film** — title, description, meta line, and the video file.
  Drop your reel at `assets/showreel.mp4` (H.264 MP4 is the safest web
  format). Until then the page shows a styled "your film lives here" panel.
- **Selected work** — five `<a class="work-item">` blocks. Swap the
  `assets/t-*.webp` thumbnails, the titles, and the category lines. Keep the
  `wi-a … wi-e` classes: they carry the editorial grid proportions.
- **About** — the two paragraphs and the tools line.
- **Contact** — replace `hello@shifatahmed.com` and the four `#` social
  links with real URLs.

There are intentionally no fake clients, statistics or testimonials.

## Swapping the hero artwork

The hero is built from layered derivatives of the supplied marble-statue
artwork:

- `assets/landscape-plate.webp` — the landscape with the statues removed
  (1672×941); stays fixed during the scroll
- `assets/statue-left.webp` / `assets/statue-right.webp` — transparent
  statue cutouts (836×941 each) that slide apart on scroll
- `assets/plate-tall.webp`, `assets/statue-left-tall.webp`,
  `assets/statue-right-tall.webp` — the same three layers cropped to the
  central 830px column for narrow screens

At rest the cutouts sit exactly over their positions in the plate, so the
frame reconstructs the full supplied composition. On scroll the figures slide
outward while the film rises from behind them at the fingertip point.

To replace the artwork you need the same three layers (plate + two cutouts);
keep the master aspect ratio (1672/941) or update `.scene-canvas` in
`css/style.css` to match, regenerate the tall variants (centre the crop on
the meeting hands), and regenerate `assets/og.jpg`.

## Local preview

Any static server works:

```bash
python3 -m http.server 8080
# → http://localhost:8080
```

## Deploy

Push to GitHub and enable **Settings → Pages → Deploy from branch → main /
(root)**. The site is fully static, so no build configuration is needed.

## Accessibility & motion

- Semantic landmarks, skip link, focus-visible styles, alt text on imagery.
- `prefers-reduced-motion` collapses the pinned hero into a static painting
  and disables reveals/parallax.
