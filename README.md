# Dasun Thathsara Hemachandra — Portfolio

Personal portfolio built with React 19, Vite and Tailwind CSS 4. Live at https://dasunthathsaraqw.github.io/

## Editing content

All text (experience, skills, integrations, projects, certifications, contact) lives in
[`src/data/content.js`](src/data/content.js). Components in `src/sections/` only render it,
so most updates are a change to that one file.

- Résumé PDF: `public/Dasun-Thathsara-Hemachandra-Resume.pdf`
- Portrait: `src/assets/portrait.jpg`
- Contact form: opens a pre-filled Gmail compose window (desktop) or the default mail app (mobile) — no third-party service

## Commands

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run lint
npm run deploy   # build first, then publish dist/ to GitHub Pages (gh-pages branch)
```
