# Shifat Ahmed — Video Editor Portfolio

An editorial, art-directed one-page portfolio. It opens on Michelangelo's
*The Creation of Adam* — as you scroll, the two figures part and the featured
film emerges from between their fingertips. Warm ivory paper, near-black ink,
a restrained burgundy accent, Fraunces + Manrope.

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

## Swapping the hero painting

The hero uses `assets/creation-wide.webp` (desktop, 2560×1162) and
`assets/creation-tall.webp` (portrait crop for narrow screens). Both are
derived from the same source painting, so the scroll choreography works on
both. If you ever replace the painting:

1. Regenerate both crops **with the same aspect ratios** (2560/1162 and
   1232/1397) so the stage framing is preserved.
2. Find the fingertip gap: `gapX` = horizontal position of the gap as a
   fraction of image width, `gapY` = vertical position as a fraction of
   height.
3. Update three places:
   - `css/style.css` — `.showcase { left / top }` (currently `50.2%` / `34.9%`)
     and the two `.layer-left` / `.layer-right` mask gradients, which split
     just around `gapX` (currently `49.9% → 53.4%` and `46.9% → 50.4%`).
   - `assets/og.jpg` — regenerate the social card so the gap sits centre.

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
