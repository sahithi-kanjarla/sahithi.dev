# Sahithi Kanjarla · Portfolio

A static website: no build step is needed to run or deploy it.

## Run locally

```
python -m http.server 8000     # then open http://localhost:8000
```

(Opening `index.html` directly mostly works, but a local server is closer to production.)

## Deploy

Upload the repo root as-is to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages).
There is no build command and the publish directory is the repo root.
Routing uses `#/hash` URLs, so no rewrite rules are required.

## Structure

```
index.html            page shell
css/style.css         site styles
js/data.js            ALL content (profile, projects, experience, skills, links)
js/main.js            rendering, routing, email menu, fun mode
js/game.js            3D basketball (three.js, loaded from CDN)
js/leaves.js          falling-leaves banner canvas
media/
  img/                banner, profile
  logos/              company, school and community logos
  icons/              tech-stack icons (names mapped in data.js → icons)
  leadership/         leadership photos
  videos/             project demo videos, loops and posters
  fun/                art / crafts / communities galleries (1.jpg, 2.jpg, …; counts in data.js → fun)
  games/              BUILT output of games-src (games.js + style.css), committed
  resume.pdf          add your resume here (the Resume button points to it)
games-src/            React/TypeScript source for Bug Run, Snake and Chaos Canvas
```

## Editing

- **Content:** edit `js/data.js`.
- **Games:** edit files in `games-src/games/`, then rebuild into `media/games/`:
  ```
  cd games-src
  npm install     # first time only
  npm run build
  ```
- **Gallery images:** drop `1.jpg, 2.jpg, …` files in `media/fun/<folder>/` and update the counts in `data.js` (`fun`).
- **Resume:** put the PDF at `media/resume.pdf`.
