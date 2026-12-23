# PrismMarket: Interactive Product Catalog

A responsive catalog of 12 fictional products, built with HTML, Tailwind CSS, JavaScript and Three.js.

This is an independent portfolio learning project. It involves no company or client work. All products and prices are made up, and nothing is for sale.

**Live preview:** https://YOUR-USERNAME.github.io/vibrant-product-catalog/

## Features
- 12 products in 3 categories (Audio, Wearables, Home) with original SVG illustrations, names and prices
- Live text search across name, category and description (case-insensitive, words in any order)
- Category filtering, and price sorting from low to high or high to low
- Search, category and sort work together
- "Clear filters" resets all three
- No-results state with ways to recover (search all categories, clear the text, reset)
- Live result count announced to screen readers
- Quick-view dialog, sticky navigation, mobile menu and back-to-top button
- Animated Three.js hero with a pause button; card entrance and hover animations
- Reduced-motion preference respected

## Keyboard controls
| Key | Action |
| --- | --- |
| Tab / Shift+Tab | Move between controls (a skip link comes first) |
| Enter / Space | Press the focused button |
| `/` | Jump to search |
| Esc | Clear search, or close the menu or dialog |

## Folder structure
```
vibrant-product-catalog/
├── index.html              Page markup
├── css/
│   └── styles.css          Compiled Tailwind (generated, do not edit)
├── src/
│   └── input.css           Tailwind source and custom components
├── js/
│   ├── data.js             Product data
│   ├── catalog.js          Search, filter and sort logic
│   ├── app.js              Rendering, events, navigation, dialog
│   └── hero3d.js           Three.js animation
├── assets/
│   └── images/             12 SVG product illustrations
├── scripts/
│   └── make-images.py      Regenerates the illustrations
├── tests/
│   └── catalog.test.mjs    Browser tests (Playwright)
├── package.json
├── package-lock.json
├── .gitignore
├── .nojekyll
└── README.md
```

## Run locally
Open `index.html` in a browser. No build step is needed. The 3D hero and web font need an internet connection; the catalog works without them.

After changing classes or styles:
```bash
npm install
npm run build:css
```

## Test notes
Automated run on 23 December 2026 in headless Chromium: **14 passed, 0 failed**.

| Area | What was checked |
| --- | --- |
| Products | 12 cards, category buttons, every image decodes |
| Search, filter, sort | Each alone and all combined; clear filters restores the original order |
| No results | Recovery buttons work; typed HTML is shown as plain text |
| Keyboard | Skip link, `/`, Esc, Tab order through search tools, Enter on a category, dialog focus return, mobile menu |
| Layout | 320, 390, 768 and 1440 px wide: no horizontal scrolling; screenshots reviewed |
| Animation | 3D scene starts; pause button works |

Run them with:
```bash
npm install
npx playwright install chromium
npm test
```

**Test limits:** Three.js was served from the local package and the Google Font was blocked, so the screenshots use a fallback font.

**Not yet tested** (tick after checking):
- [ ] Physical phone
- [ ] Firefox and Safari
- [ ] Screen reader
- [ ] Published GitHub Pages site

## Deploy with GitHub Pages
Repository **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save**.

## Credits
[Three.js](https://threejs.org) and [Tailwind CSS](https://tailwindcss.com) (MIT licence), Outfit font from Google Fonts. Built with help from Claude, an AI assistant.
