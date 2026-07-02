# DESIGN.md — davidjcrawford.github.io

This site inherits the **"Quiet Journal"** design language of the Portfolio
(`../Portfolio/DESIGN.md`) wholesale. The token file, fonts and interaction pieces are
copied verbatim so the two sites read as one system. Re-copy `src/styles/tokens.css`,
`fonts.css` and `src/styles/fonts/*` from the portfolio if they ever drift.

## Inherited from the portfolio

- **Colour** — ink `#1a1a18` on white, warm off-white `#fbfaf7`, accent red-orange
  `#ff4b33` for emphasis only. (`tokens.css`)
- **Type** — Newsreader (serif, body/lede), Inter (display/headings, bold + tight),
  IBM Plex Mono (the uppercase "instrument-panel" labels). Self-hosted; no CDN.
- **Interaction** — the glitchy `DJC` wordmark and the liquid-comet cursor, ported as-is.
- **Motion** — almost none; everything respects `prefers-reduced-motion`.

## The one page: a split hero

The high-level shape follows a reference personal-portfolio design (a split hero), but is
rendered entirely in the portfolio's system rather than the reference's own styling.

- **Layout** — a full-viewport two-column grid: text left, portrait right (photo bleeds to
  the top and right edges). Stacks to one column below ~60rem (rail hidden, portrait below).
- **Left-edge rail** — a rotated mono role label ("AI Product Manager") and the year, with a
  thin hairline between — the mock's vertical marginalia, in our label voice.
- **Stat row** — two cells echoing the reference's two-stat shape, kept **truthful**:
  "3 Careers" and "20+ Years in product". Numbers are content, easy to change; never invented.
- **The word** — an oversized `Hello` in Inter 800 (our display weight), *not* the mock's
  thin sans — this is the move that keeps it on-brand rather than a clone.
- **Lede** — a serif one-liner introducing David.
- **CTA** — a prominent accent "View the portfolio ↗" plus a mono "GitHub ↗".
- **Header** — the `DJC` wordmark + two mono links, on the light field (transparent, not the
  portfolio's black equipment bar) so the airy hero composition stays one calm surface.

## Portrait

A grayscale placeholder (grey field + faint serif monogram + a mono caption) until the real
photo lands. Swapping in the photo is a one-line change: uncomment `.portrait__img` in
`src/pages/index.astro`, drop `public/portrait.jpg`, and delete the `.portrait__ph` block.
The `grayscale(1)` filter keeps it consistent with the reference's black-and-white portrait.
