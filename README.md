# SHIFAT AHMED — Video Editor Portfolio

A single-page, scroll-driven portfolio built around one idea: **"The Creation of a Film."**
Two hands — the client's and the craft — reach for each other under a spark. As you
scroll, the hands slowly part and the spark rises into the showreel.

Static site: no frameworks, no build step, no dependencies. Just `index.html`,
`css/style.css`, `js/main.js` and `assets/`.

---

## Structure (what clients look for, in order)

| Section | Why it's there |
|---|---|
| Hero | Name, niche line, two CTAs **above the fold**, trust numbers |
| Showreel | Rises out of the hero — the spark *becomes* the reel |
| Selected Work | 6 projects, filterable, each with **role · deliverable · tools · result** |
| Stats | Views generated, projects, turnaround — proof, not adjectives |
| Process | 4 movements, sets expectations, pre-answers "how do we work?" |
| Testimonials | Third-party proof |
| Services | 3 transparent tiers with starting prices |
| About | Positioning + toolkit + client types |
| FAQ | Kills the last objections before the inbox |
| Contact | Form (composes an email), direct address, socials |

---

## Make it yours (10 minutes)

1. **Showreel** — drop your cut at `assets/showreel.mp4` (H.264 MP4, ~60–90s).
   Until then the frame shows a graceful "Your showreel lives here" card.
   The poster is `assets/thumb-frequency.jpg` — replace to change it.
2. **Projects** — edit the `<article class="work-card">` blocks in `index.html`:
   thumbnail, title, year, meta line, and *the result metric* (real numbers convert
   far better than adjectives). Set `data-cat` to one of:
   `commercial / music / documentary / narrative / corporate / fashion`.
3. **Contact** — search for `hello@shifatahmed.com` and replace everywhere
   (form action in `js/main.js`, plus the visible link).
4. **Socials** — the `href="#"` links in the contact section.
5. **Testimonials & stats** — swap in real quotes and real counts.
6. **About** — the two paragraphs under "Shifat Ahmed".
7. **Art** — every image in `assets/` is AI-generated and yours to keep or replace.
   `hands.jpg` is the hero (2048×1536, 4:3). If you swap it, update the spark
   anchor fractions in `js/main.js` (`IMG.fx`, `IMG.fy` — the fingertip position
   as a fraction of image width/height).

## Deploy

Any static host works:

- **GitHub Pages** — push, then *Settings → Pages → deploy from branch*.
- **Netlify / Vercel** — drag-and-drop the folder, or connect the repo. No build command, output dir = root.

## Performance & accessibility notes

- Fonts load from Google Fonts with `display=swap`; system serif/sans fallbacks are declared.
- Below-fold images are `loading="lazy"` and pre-compressed (30–120 KB each).
- All hero motion honors `prefers-reduced-motion`; touch devices skip cursor/parallax/magnetism.
- Semantic landmarks, alt text, focusable controls, no layout-shifting animation.
- The film-grain overlay is a pure CSS/SVG data-URI — no image request.

## Fonts

- **Cinzel** — display (the Renaissance voice)
- **Cormorant Garamond** — italic accents
- **Manrope** — UI and body
