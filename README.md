# Crypto Portfolio + Market Tracker

A compact React + Vite project built for a school presentation. The app consumes the open CoinGecko markets endpoint to show live spot prices, lets you experiment with a mock student portfolio, and surfaces quick stats for any asset in the top market-cap list.

## Features

- **Dashboard page** – hero summary, real-time stats, quick movers, and a services block to pitch in class.
- **Markets page** – searchable table with gainers/losers filters plus research service cards you can reference.
- **Portfolio page** – editable holdings grid, add-to-portfolio form, and exposure summary tiles.
- **Insights & services page** – global stats, workshop tracks, and service cards for the “value-add” slide.
- Shared Market context that refreshes CoinGecko data every two minutes, caches the last snapshot locally, and falls back to classroom demo data if the public API rate-limits.

## Getting started

```bash
npm install
npm run dev
```

The dev server prints a local URL (default `http://localhost:5173`). Press `Ctrl+C` to stop it when you are done.

### Production build

```bash
npm run build
npm run preview
```

`preview` serves the optimized build so you can double-check it before sharing.

## Data + configuration

- Market + global stats come from CoinGecko's public endpoints. Fetching logic sits inside [src/services/marketService.js](src/services/marketService.js) and the [useMarketData hook](src/hooks/useMarketData.js), which also persists the last successful payload to `localStorage`.
- When the API is unreachable or rate-limited, the app swaps to [src/data/mockMarket.js](src/data/mockMarket.js) so the UI never shows a blank state.
- All pages subscribe to the shared provider in [src/context/MarketContext.jsx](src/context/MarketContext.jsx), which also stores holdings, totals, and formatter helpers.
- Demo holdings live in the same context file; adjust the `DEFAULT_HOLDINGS` array or use the Portfolio form to add new positions at runtime.
- Styling tokens (colors, gradients, fonts) are centralized in [src/index.css](src/index.css). Component-level layout rules stay in [src/App.css](src/App.css).

> **Heads-up:** CoinGecko caps anonymous traffic. If you refresh too frequently you may see an error pill; simply wait a few seconds and refresh again.

## Available npm scripts

- `npm run dev` - start the Vite dev server with hot reload.
- `npm run build` - create an optimized production build.
- `npm run preview` - serve the build output locally.
- `npm run lint` - run the default ESLint rules.

## Troubleshooting

- Ensure Node.js 18+ is installed (Vite 8 beta expects modern runtimes).
- If styles look off, hard-refresh the browser to clear cached CSS.
- When editing holdings or using the “Add holdings” form, enter decimal numbers (e.g., `0.25`). Empty inputs are treated as zero.

Happy building and good luck with the presentation!
