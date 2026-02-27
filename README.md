# Netfilx (Netflix-style OMDb landing page)

React + Vite + Tailwind app that fetches movie data from OMDb and renders a Netflix-like landing/browse page (hero banner + horizontal poster rows).

## Run the app

```bash
cd "/Users/konakondlachinnaveeresh/netfilx app"
npm install
npm run dev
```

Open the printed URL (default `http://127.0.0.1:5173/`).

### Expected output (what you should see)

- **Top nav**: fixed navbar with red **NETFLIX** wordmark and a **Sign In** button.
- **Hero**: large banner showing OMDb featured movie **“Guardians of the Galaxy Vol. 2”** with plot + buttons.
- **Rows**: multiple horizontally scrollable poster rows (hover posters to see title overlays).

## OMDb API key

The app uses `VITE_OMDB_API_KEY` if provided, otherwise it falls back to the key from the prompt.

Optional (recommended) `.env`:

```bash
VITE_OMDB_API_KEY=dc3eee1d
```

## Verify OMDb fetching (manual)

1. Start the dev server: `npm run dev`
2. Open DevTools → **Network** tab → filter `omdbapi`.
3. Reload the page.
4. Confirm you see requests like:
   - `http://www.omdbapi.com/?i=tt3896198&apikey=...`
   - Status **200**
   - JSON response contains `Response: "True"` and `Title: "Guardians of the Galaxy Vol. 2"`

Quick CLI check (verifies the key + OMDb response):

```bash
node -e "fetch('http://www.omdbapi.com/?i=tt3896198&apikey=dc3eee1d').then(r=>r.json()).then(j=>console.log({Response:j.Response,Title:j.Title}))"
```

## Tests

```bash
npm test
```

Includes:
- OMDb client parsing/error handling tests
- Landing page render test (mocked OMDb module)

## Production build

```bash
npm run build
npm run preview
```

## Appearance checklist (Netflix-like landing page)

- Dark background (near-black), white text, Netflix-red accents
- Hero banner image with dark overlay gradients; title text readable
- Rows are horizontal, scroll smoothly (mouse wheel/trackpad), posters scale on hover
- Navbar stays fixed on scroll
