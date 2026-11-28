# Working in this project

A .NET API with a SQLite database, and a React + TypeScript frontend. The task is in `README.md`.

## Where things are

```
backend/CounterQuote.Api/
  Models/        what is stored; one class per table
  Data/          AppDbContext: one DbSet per table
  Migrations/    generated database changes; don't edit by hand
  Controllers/   the API; returns the models directly
  Program.cs     startup; applies migrations, adds two sample jobs
backend/CounterQuote.Api.Tests/   xUnit tests on an in-memory SQLite database
frontend/src/
  api.ts         types and calls to the API
  pages/         one file per screen
  main.tsx       routes
data/app.db      the database, created on first run
```

The web app runs on port 5173 and the API on 5080. Vite sends `/api` to the API. Try API calls at http://localhost:5080/swagger.

## Commands

| Task | Where | Command |
|---|---|---|
| Run the API | `backend/CounterQuote.Api` | `dotnet run` |
| Run the web app | `frontend` | `npm install`, then `npm run dev` |
| Run the tests | `backend` | `dotnet test` |
| Check the frontend | `frontend` | `npm run build` |
| Change the database | `backend/CounterQuote.Api` | `dotnet tool restore`, then `dotnet ef migrations add <Name>` |

With Docker instead, from the project folder: `docker compose up --build`, `docker compose run --rm api dotnet test ..`, `docker compose run --rm api dotnet ef migrations add <Name>`, `docker compose restart api`. Changes in `frontend/src` show up by themselves. After adding an npm package, run `docker compose up --build` again.

## Changing what gets saved

The database is SQLite, in `data/app.db`. To add a field:

1. Add the property to the class in `Models/`. A required field needs a default value, so existing rows stay valid.
2. Create a migration.
   - Without Docker: stop the API (Windows locks its files while it runs), then from `backend/CounterQuote.Api` run `dotnet tool restore` and `dotnet ef migrations add <Name>`.
   - With Docker: from the project folder run `docker compose run --rm api dotnet ef migrations add <Name>`. No need to stop it.
3. Add the field to the type in `frontend/src/api.ts`, then use it in the screen.
4. Run the tests. They fail if a model change has no migration.
5. Start the API again (`docker compose restart api` with Docker). It applies the migration and keeps saved data.

For a new table: add a class in `Models/`, add a `DbSet` in `Data/AppDbContext.cs`, then do the same. `JobsController` handles only the job itself, so related tables need changes there:

- Reading: replace `FindAsync` with a query that uses `.Include(...)`.
- Updating: `SetValues` skips lists, so add, change and remove the related rows yourself.
- In the related class, keep `JobId` and leave out a `Job` property, which would make the JSON loop.

`PUT` replaces the whole job, so send every field.

Never change the database structure by hand; always use a migration.

To look at the data, open `data/app.db` in DB Browser for SQLite (https://sqlitebrowser.org). To start over, stop the app and delete every file in `data` that starts with `app.db`.


## Countertop design persistence

Each job stores its latest countertop configuration in `Jobs.CountertopConfigJson`. The value is JSON produced by the frontend and includes shape, dimensions, material, edge, corner finish and sink count. The quote is recalculated from that configuration in the frontend, so derived totals are not stored as duplicate data.

The `AddCountertopConfig` migration adds this nullable column without deleting existing jobs. On API startup, `Database.Migrate()` applies it automatically. In the job workspace, use **Save countertop design** after changing the drawing; reopening the job restores the saved configuration.

## Countertop preview geometry

The SVG preview scales sink symbols with the drawing and annotates overall width/depth plus return width and leg depth for L/U layouts. Dimension inputs reserve a minimum inner opening so L/U paths do not collapse into invalid polygons. The preview is still conceptual; fabrication measurements, sink templates, seam placement and shop tolerances must be confirmed before cutting stone.

## Pricing model and verification

The pricing calculation lives in `frontend/src/features/countertop/pricing.ts`. It uses a configurable installed base rate per square foot, upgraded edge rates per outline linear foot, waterfall rates per end panel, corner-finish rates per polygon corner, and a cutout charge for each sink beyond the first standard sink. These are demonstration USD assumptions, not a shop price book. Research links and limitations are in `docs/PRICING_RESEARCH.md`.

Run the frontend pricing unit tests from `frontend`:

```bash
npm run test:pricing
```

The test command compiles the pure pricing module with the project's TypeScript compiler and runs Node's built-in test runner; it does not add a third-party test dependency. Run the full frontend type-check and production bundle with `npm run build` after `npm install`.

`waterfallEnds` is stored in the existing `CountertopConfigJson` JSON field, so adding the optional setting does not require a new SQLite migration. Older saved configurations without the property default to one waterfall end when the waterfall profile is selected.
