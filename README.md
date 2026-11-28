# StoneApp – Countertop Configurator & Quote Estimator

A full-stack countertop configuration and pricing application that allows users to design countertop layouts, customize materials and finishes, visualize dimensions, and generate an itemized price estimate.

Built using **React, TypeScript, ASP.NET Core 8, Entity Framework Core and SQLite**.

## Application Preview

### Rectangle Countertop
![Rectangle countertop configuration](screenshots/01-rectangle-quote.png)

### L-Shaped Countertop
![L-shaped countertop configuration](screenshots/02-l-shape.png)

### U-Shaped Countertop with Waterfall
![U-shaped countertop configuration](screenshots/03-u-shape-waterfall.png)

## Features

### Countertop Design
- Configure Rectangle, L-shaped and U-shaped countertops.
- Edit countertop dimensions in inches.
- Interactive SVG top-view visualization.
- Dimension annotations and sink placement.
- Live area and perimeter calculations.

### Material & Finish Customization
- Materials: Granite, Quartz and Marble.
- Edge profiles: Standard/Eased, Bullnose, Beveled and Waterfall.
- Corner finishes: Eased, Rounded and Mitered.
- Configure zero, one or two sink cutouts.
- Select one or two waterfall end panels.

### Pricing Engine
- Material-based installed pricing.
- Edge upgrade calculations.
- Corner finishing charges.
- Sink cutout pricing.
- Waterfall end-panel pricing.
- Itemized quote with live price updates.

### Job Management & Persistence
- Create and manage countertop jobs.
- Save countertop configurations.
- Restore saved designs when reopening a job.
- Persist configuration data using ASP.NET Core and SQLite.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, TypeScript, Vite |
| UI & Drawing | SVG, CSS |
| Routing | React Router |
| Data Fetching | TanStack Query |
| Backend | ASP.NET Core 8, C# |
| ORM | Entity Framework Core |
| Database | SQLite |
| Testing | .NET Tests, Node.js Test Runner |
| Containerization | Docker, Docker Compose |

## Architecture

The application follows a frontend/backend architecture.

```text
                 User
                  |
                  v
       React + TypeScript Frontend
                  |
          REST API Requests
                  |
                  v
          ASP.NET Core 8 API
                  |
                  v
         Entity Framework Core
                  |
                  v
               SQLite
```

The frontend handles countertop configuration, SVG visualization and pricing calculations. The backend exposes REST APIs and persists job and countertop configuration data.

## Project Structure

```text
stoneapp-countertop-quote/
│
├── backend/
│   ├── CounterQuote.Api/
│   │   ├── Controllers/
│   │   ├── Data/
│   │   ├── Migrations/
│   │   ├── Models/
│   │   └── Program.cs
│   │
│   ├── CounterQuote.Api.Tests/
│   └── CounterQuote.sln
│
├── frontend/
│   ├── src/
│   │   ├── features/
│   │   │   └── countertop/
│   │   ├── pages/
│   │   ├── api.ts
│   │   └── index.css
│   ├── scripts/
│   └── package.json
│
├── docs/
│   └── PRICING_RESEARCH.md
│
├── screenshots/
│
├── data/
├── ANSWERS.md
├── DEVELOPMENT.md
├── docker-compose.yml
└── README.md
```

## Getting Started

### Prerequisites

- .NET SDK 8 or newer
- Node.js 20.19+ or 22.12+
- npm

### 1. Clone the repository

```bash
git clone https://github.com/Parthamesh126/stoneapp-countertop-quote.git

cd stoneapp-countertop-quote
```

### 2. Start the Backend

Open a terminal:

```bash
cd backend/CounterQuote.Api

dotnet restore

dotnet run
```

Backend API:

`http://localhost:5080`

Swagger API documentation:

`http://localhost:5080/swagger`

### 3. Start the Frontend

Open another terminal from the project root:

```bash
cd frontend

npm install

npm run dev
```

Frontend application:

`http://localhost:5173`

The backend applies EF Core migrations on startup. The SQLite database is created automatically when the application runs.

## Running Tests

### Backend Tests

From the `backend` directory:

```bash
dotnet test
```

### Frontend Pricing Tests

From the `frontend` directory:

```bash
npm run test:pricing
```

### Frontend Production Build

```bash
npm run build
```

## Pricing Methodology

The pricing engine uses illustrative USD assumptions based on countertop pricing research.

The estimate considers:

- Countertop area and material-specific installed base rates.
- Upgraded edge finishing.
- Waterfall end panels.
- Non-standard corner finishes.
- Additional sink cutouts.

The first standard sink cutout is included in the base pricing assumption.

Research sources, calculation assumptions and pricing limitations are documented in:

[`docs/PRICING_RESEARCH.md`](docs/PRICING_RESEARCH.md)

## Known Limitations

This project is a conceptual countertop estimator, not a fabrication-ready drawing or final supplier quote.

Current limitations include:

- Illustrative pricing assumptions rather than verified supplier rates.
- Full polygon outline used as a proxy for chargeable upgraded edge length.
- No slab nesting, waste or material yield calculations.
- No seam planning or backsplash configuration.
- No site-specific templating, plumbing, demolition or tax calculations.

Actual dimensions, exposed edges and prices should be verified by a countertop fabricator.

## Future Improvements

- Segment-level exposed-edge selection.
- Advanced countertop geometry and angled layouts.
- Slab optimization and material waste calculations.
- Seam planning and backsplash support.
- Sink and cooktop templates.
- Fabricator-managed pricing configuration.
- Additional validation and automated tests.

## Author

**Prathmesh Sudhakar Kanher**

Software Engineer | Full Stack Development

GitHub: [@Parthamesh126](https://github.com/Parthamesh126)

---

*Built as a full-stack countertop configuration and estimation project using React, TypeScript and ASP.NET Core.*
