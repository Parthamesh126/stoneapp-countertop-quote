# Draw a counter, quote a counter

A countertop quoting prototype built from the supplied starter project. It lets a user create a job, configure a rectangle/L/U countertop, see a live SVG top-view preview and itemized estimate, and save/reload the latest design.

## Features

- Rectangle, L-shaped and U-shaped layouts with editable inch dimensions.
- SVG preview with dimension annotations and sink symbols.
- Granite, quartz and marble material options.
- Standard/eased, bullnose, beveled and waterfall edge options.
- Eased, rounded and mitered corner finishes; zero, one or two sink cutouts.
- Waterfall end-panel quantity (one or two) with per-panel pricing.
- Live area, perimeter and itemized quote calculation.
- Save/reload design configuration with the existing job API and SQLite database.
- Pricing assumptions and source links in `docs/PRICING_RESEARCH.md`.

## Tech stack

- Frontend: React 18, TypeScript, Vite, React Router and TanStack Query.
- Backend: ASP.NET Core 8 / C# with Entity Framework Core
- Persistence: SQLite.
- Drawing: SVG.

## Run locally

Requirements: .NET SDK 8 or newer, Node.js 20.19+ or 22.12+, npm.

Open two terminals from the project root.

**API**

```bash
cd backend/CounterQuote.Api
dotnet run
```

API: `http://localhost:5080` · Swagger: `http://localhost:5080/swagger`

**Frontend**

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

The API applies EF Core migrations on startup. SQLite data is stored in `data/app.db` and is created on first run.

## Verify

```bash
# backend folder
dotnet test

# frontend folder
npm run test:pricing
npm run build
```

Or run the supplied Docker setup from the project root:

```bash
docker compose up --build
```

## Pricing model and limitations

The installed base rates are demonstration assumptions in USD. They assume material, standard fabrication, a standard eased edge and normal installation are bundled. Edge upgrades, waterfall end panels, non-standard corner finishes and sink cutouts are itemized. See `docs/PRICING_RESEARCH.md` for source links, calculation units and caveats.

This is a conceptual estimator, not a fabrication drawing or final quote. It currently approximates chargeable upgraded edge length using the full polygon outline. It does not model slab nesting/yield, seams, backsplash, site-specific templating, plumbing, demolition or tax. Actual exposed edges, dimensions and prices must be confirmed by a fabricator.

## Assignment response

See `ANSWERS.md` for research, pricing rationale, AI usage, omissions, setup instructions and the required screenshot checklist. See ANSWERS.md for the completed assignment responses and screenshots/ for the three application screenshots.
