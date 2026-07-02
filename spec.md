# spec.md — davidjcrawford.github.io (profile front door)

## Purpose

The root landing page for **David J Crawford**, served at the apex of the GitHub Pages
user site (`https://davidjcrawford.github.io/`). A quiet, confident "front door" that
introduces David and hands off to the two things that matter right now: the **Portfolio**
project site and **GitHub**.

## Why a separate project

GitHub Pages reserves the domain root for a repo named exactly `davidjcrawford.github.io`
(the *user site*). The portfolio lives in the `Portfolio` repo and is therefore locked to
the `/Portfolio/` subpath (a *project site*). The root URL can only be served from this
repo — so the profile must be its own project, linking across to the portfolio.

## Scope (v1)

- A single hero screen (the split composition — see DESIGN.md).
- Exactly two outbound links: the Portfolio and GitHub.
- A portrait slot with a monochrome placeholder (real photo dropped in later, no rework).
- Canonical **root** `robots.txt`, `llms.txt` and `sitemap.xml` that point agents at both
  this profile and the portfolio — the root is where these conventions are authoritative.

Out of scope for now: additional pages, a blog, contact forms, analytics.

## Non-negotiables

- **Static.** Astro, no adapter; `dist/` deploys to GitHub Pages via Actions (`base: '/'`).
- **Visually one system with the portfolio.** Same design tokens, fonts and interaction
  vocabulary (see DESIGN.md); no new fonts or colours.
- **Dependency-light.** Astro + IBM Plex Mono (fontsource); Inter + Newsreader self-hosted.
- **No invented facts about David.** Copy stays truthful (e.g. the "three careers" stat).
- **Accessible & progressively enhanced.** Works with no JS; motion respects reduced-motion.

## Deployment

Push to `main` → GitHub Actions (`withastro/action` + `actions/deploy-pages`) →
`https://davidjcrawford.github.io/`.
