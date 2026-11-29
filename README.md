# Shantanu Bhonsle — UI/UX Portfolio

A React (Vite) rebuild of the single-file portfolio site. Same design, same content —
now split into components so it's easy to edit, extend, or plug into a real dev workflow.

## Project structure

```
shantanu-portfolio/
├── index.html              # Vite entry HTML (fonts + root div)
├── src/
│   ├── main.jsx             # React root
│   ├── App.jsx               # Page layout + scroll-spy logic
│   ├── index.css             # All styles (design tokens at the top)
│   └── components/
│       ├── Reveal.jsx        # Scroll-fade-in wrapper
│       ├── TopBar.jsx
│       ├── ProcessRail.jsx   # Empathize→Define→Ideate→Prototype→Test rail
│       ├── Hero.jsx
│       ├── Empathize.jsx
│       ├── Define.jsx
│       ├── Ideate.jsx
│       ├── Prototype.jsx
│       ├── TestOutcome.jsx
│       └── FooterContact.jsx
├── package.json
└── vite.config.js
```

## Run it locally

You'll need [Node.js](https://nodejs.org) (v18+) installed.

```bash
npm install
npm run dev
```

This opens the site at `http://localhost:5173` with hot reload — edit any file in
`src/` and the browser updates instantly.

## Build for production

```bash
npm run build
```

This outputs a static, optimized site into a `dist/` folder — that's what you deploy.

## Deploy (free, ~2 minutes)

**Vercel (recommended for React/Vite):**
1. Push this folder to a GitHub repo
2. Go to vercel.com → "New Project" → import the repo
3. Vercel auto-detects Vite — just click Deploy
4. You get a live link like `shantanu-portfolio.vercel.app`

**Netlify:**
1. Run `npm run build` locally
2. Go to app.netlify.com/drop and drag in the `dist/` folder
3. Live link instantly; create a free account to keep it permanent

Either way, the same link works on desktop and mobile — the layout is responsive.

## Editing content

Each section's copy lives in its own component file under `src/components/` —
e.g. to update your case study text, edit `Define.jsx` or `Ideate.jsx`. No need
to touch CSS or the rail logic.
