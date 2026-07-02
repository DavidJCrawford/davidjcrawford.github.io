# davidjcrawford.github.io

The profile front door for **David J Crawford**, served at the root of the GitHub Pages
user site: <https://davidjcrawford.github.io/>. A single split-hero page that introduces
David and links to the [Portfolio](https://davidjcrawford.github.io/Portfolio/) and
[GitHub](https://github.com/DavidJCrawford).

Built with [Astro](https://astro.build) (static, no adapter), sharing the Portfolio's
"Quiet Journal" design system. See [`spec.md`](./spec.md) and [`DESIGN.md`](./DESIGN.md).

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # → dist/
```

## Deploy

Push to `main`; GitHub Actions builds and publishes to GitHub Pages.

## Adding the portrait

Drop `public/portrait.jpg`, then in `src/pages/index.astro` uncomment the `.portrait__img`
tag and delete the `.portrait__ph` placeholder block.
