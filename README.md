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
| Frontend | Angular (standalone components, TypeScript) |
| API docs | Swagger / OpenAPI |

## Features

- **Wafers** — full CRUD (create / read / update / delete) over REST.
- **Defects** — CRUD plus filtering by `type` and `minSeverity`, linked to a wafer (one-to-many, cascade delete).
- **Dashboard** — live counts: total wafers, total defects, defects by severity (1–5), wafers by status.
- **Seed data** — ~10 wafers and ~30 defects generated on first run so the app is never empty.
- **CORS** configured for the Angular dev server.

## Project layout

```
fabtrack/
  FabTrack.Api/     ASP.NET Core Web API  (models, EF Core DbContext, controllers)
  fabtrack-web/     Angular frontend       (services, dashboard + wafers pages)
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
| GET    | `/api/defects?type=&minSeverity=` | list/filter defects |
| GET/POST/PUT/DELETE | `/api/defects/{id}` | defect CRUD |

## Screenshots

_TODO: add dashboard + wafers page screenshots._

## Planned next (stretch)

- JWT auth (register/login, `[Authorize]` on controllers) — `User` model already in place.
- Charts on the dashboard.
- NoSQL store for a second data source.
- Docker Compose for one-command run.
