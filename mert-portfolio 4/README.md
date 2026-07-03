# Mert Can Boyar — Personal Site

A React + Vite + Tailwind CSS portfolio site with sections for projects, blog,
podcast, videos, games, and websites.

## Edit your content

Everything you see on the site (name, bio, social links, and every card in
every section) comes from one file:

```
src/data/content.js
```

Open it and replace the placeholder entries with your real stuff. Each
array item (project, blog post, episode, video, game, website) becomes one
card — add or remove objects freely, no other file needs to change.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL it prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Output goes to `dist/`.

## Deploy (free options)

- **Vercel**: `npx vercel` from this folder, or connect the repo at vercel.com — auto-detects Vite.
- **Netlify**: drag-and-drop the `dist/` folder at app.netlify.com/drop, or connect your repo (build command `npm run build`, publish directory `dist`).
- **GitHub Pages**: push this folder to a GitHub repo, then use the `gh-pages` package or GitHub Actions to deploy the `dist/` folder.

## Project structure

```
src/
  data/content.js       ← edit this for all site content
  components/
    Nav.jsx              navigation bar
    Hero.jsx              header / intro
    Section.jsx           reusable card-grid section (used for each category)
    Contact.jsx            contact / footer CTA
    Footer.jsx              bottom bar
  App.jsx                 assembles all sections
  index.css                Tailwind + theme styles
```

## Customizing the look

Colors, fonts, and section accents live in:

- `src/index.css` — background, fonts, gradient accents
- `src/components/Section.jsx` — the `ACCENTS` object controls each section's color (pink, yellow, blue, green, orange, purple)
