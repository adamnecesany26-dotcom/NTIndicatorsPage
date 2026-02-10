# NT Indicators — Landing

Minimal landing site for free NinjaTrader indicators. Built with Vite, React, TypeScript, Tailwind CSS, and shadcn/ui.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
```

Output is in `dist/`.

## Project structure

- **`src/components/`** — Reusable UI (shadcn in `ui/`) and layout (header, footer) and landing (EmailGate, DonateSection)
- **`src/data/`** — Mock indicator data (`indicators.ts`)
- **`src/layouts/`** — Main layout with header and footer
- **`src/pages/`** — Landing, Product Detail, About, Tutorial
- **`src/lib/`** — Utilities (e.g. `cn` for Tailwind)

## Pages

- **`/`** — Landing: hero, short explanation, indicator grid, email gate, donate
- **`/product/:slug`** — Product detail: name, gallery, description, features, email gate, donate
- **`/about`** — Short intro and why the indicators exist
- **`/tutorial`** — How each indicator works (placeholder diagrams)

Email gate and PayPal donate are UI-only (no backend). Replace the PayPal URL in `DonateSection` with your own button when ready.
