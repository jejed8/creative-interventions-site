# Creative Interventions: website

Open `index.html` directly in a browser (no local server needed), or upload the whole folder to any static host (GitHub Pages, Netlify, school server).

## Files
- `index.html`: page structure
- `style.css`: all styles (colours, type, layout)
- `app.js`: drawing, flipping, colour flood, timer, notes, session log, deck browser
- `cards.js`: **edit this to change card text or add cards**
- `cards/`: card art as WebP (720×1008), named `<id>-recto.webp` / `<id>-verso.webp`
- `fonts/`: Archivo (variable width + weight) and Wix Madefor Text, bundled so it works offline

## Replacing card art
Export the card from Figma, convert it to WebP at 720×1008 and save it in `cards/` with the same name. If an image is ever missing, the site draws a stand-in card from the category colour and pictogram.

## Shortcuts
D draw · F flip · Esc close · ←/→ browse in the card viewer
A card link like `index.html#detachment` opens that card on the table.
