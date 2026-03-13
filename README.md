# Aerial Vision Technologies LLC

Professional website for Aerial Vision Technologies LLC — enterprise drone solutions and aerial intelligence services.

## Stack

- **React 18** + **Vite 5**
- **CSS Modules** for scoped component styles
- **Google Fonts** (Cormorant Garamond, Rajdhani, JetBrains Mono)
- Zero runtime dependencies beyond React

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build

```bash
npm run build
# Output goes to /dist
```

## Deploy to Vercel

### Option 1 — Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 2 — GitHub Integration
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repository
4. Vercel auto-detects Vite — click **Deploy**

No extra configuration needed. Vercel handles the Vite build automatically.

## Project Structure

```
aerial-vision/
├── index.html              # Vite HTML entry
├── vite.config.js
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx             # Root — cursor, scroll reveal
    ├── index.css           # Global CSS variables & shared classes
    └── components/
        ├── LogoMark.jsx    # SVG logo (shared)
        ├── Nav.jsx / .module.css
        ├── Hero.jsx / .module.css
        ├── Stats.jsx / .module.css
        ├── Services.jsx / .module.css
        ├── Mission.jsx / .module.css
        ├── Technology.jsx / .module.css
        ├── Industries.jsx / .module.css
        ├── Process.jsx / .module.css
        ├── CTA.jsx / .module.css
        └── Footer.jsx / .module.css
```

## Customization

- **Colors** — edit CSS variables in `src/index.css`
- **Content** — each component exports data arrays at the top of the file
- **Contact info** — update email/phone in `CTA.jsx` and `Footer.jsx`
- **Company details** — update copy in `Mission.jsx`
