# Kubeshan Govender — Portfolio

A one-page, game-themed developer portfolio (a world map of levels to travel through) that stays
recruiter friendly: a **Classic CV** toggle, a one-click CV download and plain headings.

Built with Vite + React + TypeScript and plain CSS (custom properties). Fonts are self-hosted via Fontsource.

## Editing content

Everything on the page (text, levels, projects, skills, links, page title and meta description)
comes from [`src/content.json`](src/content.json). Edit that file and rebuild; no component changes needed.

- `levels[].status` is `done`, `current` or `next`. The `current` level is selected by default;
  `next` levels are left out of the Classic CV view. Any number of levels works.
- Leave `demo`, `image` or `linkedin` empty (`""`) to hide that link or show a placeholder.
- Images and the CV live in [`public/`](public); reference them without a leading slash, e.g. `"assets/docs/Kubeshan-Govender-CV.pdf"`.

Recruiters can be sent straight to the CV view: `https://<user>.github.io/Portfolio/?view=classic`.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
```

## Contact form

By default the form opens the visitor's mail app with the message pre-filled. To send through
[Formspree](https://formspree.io) instead, set `VITE_FORM_ENDPOINT` (see `.env.example`) locally in
`.env`, and on GitHub as a repository **variable** (Settings → Secrets and variables → Actions → Variables).

## Deploy (GitHub Pages)

`.github/workflows/deploy.yml` builds and deploys on every push to `main`.
One-time setup: repository **Settings → Pages → Source: GitHub Actions**.
