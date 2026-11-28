# Answers

- **Name:** Prathmesh Sudhakar Kanher
- **Email** (the one you applied with): prathameshkanher123@gmail.com
- **Phone** (optional): 7758969595

## 1. What did you need to research, and how did you do it?

I researched how countertop shops turn a measured layout into an estimate. The sources I reviewed use square footage as a starting point, then account for selected surface/material, edge options, cutouts and project-specific services. I also checked how a major retailer's estimator separates the basic price from options such as additional sink cutouts, radius corners, removal and plumbing. I used these sources to choose a transparent, configurable demonstration model rather than presenting the numbers as a supplier price list.

Sources: [The Home Depot Countertop Project Estimation Worksheet](https://www.homedepot.com/hdus/en_US/DTCCOM/HomePage/Categories/Kitchen/Countertops/Docs/Countertop-Project-Estimation-Sheet.pdf), [Stonify pricing methods](https://www.stonify.io/resources/industry-knowledge/pricing-methods), and [Stonify pricing add-ons](https://www.stonify.io/resources/industry-knowledge/pricing-add-ons). More detail and the assumptions are in `docs/PRICING_RESEARCH.md`.

## 2. How did you decide what to charge for, and how?

The estimate starts with the drawn net area multiplied by a material-specific installed base rate. The base rate is assumed to include the stone, standard fabrication, standard eased edge and normal installation. It then itemizes upgraded edge finishing, waterfall end panels, non-standard corner finishing and additional sink cutouts (the first standard sink cutout is included in the base assumption). The waterfall option is priced per end panel rather than by the countertop perimeter. All rates are illustrative USD assumptions within broad published ranges where available; corner rates are prototype assumptions. The outline length is currently used as a proxy for finished edge length, so a fabricator must confirm which segments are actually exposed. See `docs/PRICING_RESEARCH.md` for the model, source links and limitations.

## 3. How did you use AI? Where did it help, and how did you lead it?

I used an AI coding assistant to accelerate implementation, review calculations, generate test cases and improve documentation. I directed it to preserve the supplied React/TypeScript and ASP.NET Core stack, use SVG for the top-view drawing, keep the starter job workflow, and avoid adding optional features that would distract from the core task. I ran the application, tested the three required shapes and save/reload flow, and used the observed results to guide follow-up changes. I reviewed the pricing assumptions and documented where they are estimates rather than verified shop rates.

## 4. What would you ask an industry expert to check or improve this?

I would ask a fabricator to validate the material/base rates for their region and price book; identify which edges are exposed versus against walls; confirm whether standard edges, the first sink cutout, templating and installation are bundled; and review the treatment of inside corners, waterfall panels, seams, slab yield, sink templates and overhang supports. I would also ask them to confirm whether corner work should be priced per corner or included in the selected edge profile.

## 5. What did you leave out, and what would you work on next?

I kept the geometry to rectangle, L and U layouts as requested. I left out optional angled/non-90-degree legs, bumpouts, freehand drawing and shapes with more than three legs. The current preview is a conceptual 2D top view, not a fabrication/CNC drawing. The next production improvements would be segment-level exposed-edge selection, slab nesting and waste/yield calculations, seam planning, backsplash and overhang options, sink/cooktop templates, local tax and installation rules, and a fabricator-managed price book.

## How to run it

Requirements: .NET SDK 8 or newer, and Node.js 20.19+ or 22.12+ with npm. Docker is optional.

From a fresh unzip, open two terminals in the project folder:

**Terminal 1 — API**

```bash
cd backend/CounterQuote.Api
dotnet run
```

The API runs at `http://localhost:5080`; Swagger is at `http://localhost:5080/swagger`.

**Terminal 2 — frontend**

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

**Tests and production build**

```bash
# From backend/
dotnet test

# From frontend/
npm run test:pricing
npm run build
```

Alternatively, from the project root, `docker compose up --build` starts the app using the supplied Docker setup.

## What we should know to evaluate it

1. Create a job from the jobs page and open it.
2. Try Rectangle, L-shaped and U-shaped layouts; change the dimensions and observe the live SVG preview and area/perimeter.
3. Change Granite, Quartz and Marble; try standard, bullnose, beveled and waterfall edges; change corner finish; and try zero, one and two sinks.
4. Select one or two waterfall end panels when the waterfall option is selected.
5. Save the design, refresh the browser and reopen the job. The latest configuration should be restored.

Known limitations: pricing is an illustrative USD estimate, not a shop quote. Edge upgrades currently use the full polygon outline as a proxy rather than only exposed edge segments. The model does not calculate slab yield, seams, backsplash, site-specific templating, plumbing, demolition or taxes. A fabricator must verify all dimensions and rates before production.

## Screenshots

Three screenshots captured from the running application are included in screenshots.

- `01-rectangle-quote.png` — job workspace with rectangle drawing and quote breakdown.
- `02-l-shape.png` — L-shaped drawing with dimensions and sink selection.
- `03-u-shape-waterfall.png` — U-shaped drawing with waterfall panel pricing.

Capture these from the running application at a readable desktop size. Do not use mockups in place of the real application.
