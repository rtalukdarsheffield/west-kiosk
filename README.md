# W.E.S.T. Web Kiosk

Touch-first web replacement for the Decisions Unit **Ward Electronic Service-User Terminal** (formerly a macro-enabled PowerPoint).

- No macros / no PowerPoint runtime
- Works offline from a local build
- Large touch targets, side navigation, idle return-to-home

## Develop

```bash
cd west-kiosk
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Host on GitHub Pages (no Mac left on)

Live site: **https://rtalukdarsheffield.github.io/west-kiosk/**

Repo: https://github.com/rtalukdarsheffield/west-kiosk

**iPad kiosk:** open that URL → Share → Add to Home Screen → Guided Access.

To publish updates:

```bash
cd west-kiosk
npm run deploy
```

That builds `dist/` and pushes it to the `gh-pages` branch. Wait a minute, then refresh the iPad.

> The site is **public** on the internet. Fine for a general ward info board; do not put confidential patient data in the content.

## Build for a local ward PC

```bash
npm run build
```

Copy the entire `dist/` folder to the kiosk PC.

### Option A — local preview server

```bash
npx --yes serve dist -l 4173
```

Or from this project after build: `npm run serve`

### Option B — browser kiosk mode (Windows example)

```bat
"C:\Program Files\Google\Chrome\Application\chrome.exe" --kiosk --app=http://localhost:4173
```

### Behaviour

- **Idle reset:** returns to Home after 3 minutes without touch
- **Fullscreen:** first tap requests fullscreen (or use browser kiosk flags)
- **Content:** edit `src/content/*.ts` then rebuild

## Content notes

- Original media restored from the PPTM, including staff portraits. JPEG-XR (`.wdp`) assets were converted with `jxrlib`.
- Visual branding follows the original kiosk: lime green field background, black navigation, NHS / Improving Lives logos, and brand line graphic.
- Medication A–Z is searchable; detailed leaflets were not embedded in the deck — the UI directs people to ask staff for a printed copy.

## Source

Migrated from `WEST SLIDE 2019 Decisions Unit.pptm` (content version December 2025).
