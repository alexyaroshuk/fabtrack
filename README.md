# FabTrack

A full-stack **photolithography wafer & defect tracker**. Engineers log silicon
wafers moving through the chip-patterning line, record defects found on each, and
view line health on a dashboard.

Built as a focused, end-to-end demo of an **ASP.NET Core Web API + Angular** stack.

> Built with [Claude Code](https://claude.com/claude-code) (GenAI-assisted development).

## Stack

| Layer    | Tech |
|----------|------|
| Backend  | ASP.NET Core Web API (.NET 10), C# |
| Data     | Entity Framework Core + SQLite (code-first migrations) |
| Frontend | Angular (standalone components, TypeScript), Angular Material, ng2-charts/Chart.js |
| API docs | Swagger / OpenAPI |

## Features

- **Wafers** — full CRUD over REST; Material table that links through to a detail page.
- **Wafer detail** — visual **defect map**: each defect plotted on the wafer surface by X/Y location, colored by severity, plus a table and an inline "log defect" form.
- **Defects** — dedicated page with filtering by `type` and `min severity`; CRUD API linked to a wafer (one-to-many, cascade delete).
- **Dashboard** — stat cards + **charts** (defects by type, defects by severity) fed by a server-side aggregation endpoint `GET /api/stats/summary`.
- **Seed data** — ~10 wafers and ~30 defects generated on first run so the app is never empty.
- **CORS** configured for the Angular dev server.

## Project layout

```
fabtrack/
  FabTrack.Api/     ASP.NET Core Web API  (models, EF Core DbContext, controllers)
  fabtrack-web/     Angular frontend       (services, dashboard / wafers / wafer-detail / defects pages)
```

## Run it

Two terminals. **Backend first** (the frontend calls it).

### 1. Backend — http://localhost:5103

```bash
cd FabTrack.Api
dotnet run
```

On startup it applies EF Core migrations, creates/seeds `fabtrack.db`, and serves:
- API under `http://localhost:5103/api/wafers` and `/api/defects`
- Swagger UI at `http://localhost:5103/swagger`

### 2. Frontend — http://localhost:4200

```bash
cd fabtrack-web
npm install      # first time only
ng serve
```

Open `http://localhost:4200`. The dashboard shows seeded counts; the Wafers page
lists, adds, and deletes wafers against the live API.

## Prerequisites

- .NET SDK 10
- Node.js + Angular CLI (`npm install -g @angular/cli`)

## API reference

| Method | Route | Purpose |
|--------|-------|---------|
| GET    | `/api/wafers`            | list wafers (with defects) |
| GET    | `/api/wafers/{id}`       | one wafer |
| POST   | `/api/wafers`            | create wafer |
| PUT    | `/api/wafers/{id}`       | update wafer |
| DELETE | `/api/wafers/{id}`       | delete wafer (cascades defects) |
| GET    | `/api/defects?type=&minSeverity=&waferId=` | list/filter defects |
| GET/POST/PUT/DELETE | `/api/defects/{id}` | defect CRUD |
| GET    | `/api/stats/summary`     | aggregated counts for the dashboard |

## Screenshots

**Dashboard** — stat cards + defects-by-type / defects-by-severity charts:

![Dashboard](docs/screenshots/dashboard.png)

**Wafers** — Material table, rows link through to detail:

![Wafers](docs/screenshots/wafers.png)

**Wafer detail** — defects plotted on the wafer surface by location + severity:

![Wafer detail](docs/screenshots/wafer-detail.png)

**Defects** — filter by type / severity:

![Defects](docs/screenshots/defects.png)

## Planned next (stretch)

- JWT auth (register/login, `[Authorize]` on controllers) — `User` model already in place.
- NoSQL store for a second data source.
- Docker Compose for one-command run.
- Deploy to Azure free tier.
