import { defineConfig } from 'astro/config';

// The root user-site: served from https://davidjcrawford.github.io/ (base '/'),
// not a subpath. Static, no adapter — dist/ deploys straight to GitHub Pages.
// The "front door" that hands off to the Portfolio project site. See spec.md.
export default defineConfig({
  site: 'https://davidjcrawford.github.io',
  base: '/',
  devToolbar: { enabled: false },
  vite: {
    // This environment's file events don't reach the dev watcher; poll so HMR fires.
    // Dev-only; no effect on the production build.
    server: { watch: { usePolling: true, interval: 200 } },
  },
});
