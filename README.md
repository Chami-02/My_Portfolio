# parindragallage.com

[![Live site](https://img.shields.io/website?url=https%3A%2F%2Fparindragallage.com&label=parindragallage.com&up_message=live)](https://parindragallage.com)
[![Release](https://img.shields.io/github/v/release/Chami-02/My_Portfolio)](https://github.com/Chami-02/My_Portfolio/releases/latest)
[![CI Pipeline](https://github.com/Chami-02/My_Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Chami-02/My_Portfolio/actions/workflows/ci.yml)
[![Deploy to Production](https://github.com/Chami-02/My_Portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/Chami-02/My_Portfolio/actions/workflows/deploy.yml)
[![Production health check](https://github.com/Chami-02/My_Portfolio/actions/workflows/health-check.yml/badge.svg)](https://github.com/Chami-02/My_Portfolio/actions/workflows/health-check.yml)
[![CodeQL](https://github.com/Chami-02/My_Portfolio/actions/workflows/codeql.yml/badge.svg)](https://github.com/Chami-02/My_Portfolio/actions/workflows/codeql.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

The source code for **[parindragallage.com](https://parindragallage.com)**: a production-ready personal portfolio, blog, and content-management platform.

**Live:** https://parindragallage.com · **Releases:** [v1.0.0 (7 November 2026) and later](https://github.com/Chami-02/My_Portfolio/releases) · **Changes:** [CHANGELOG.md](./CHANGELOG.md)

The project combines a public React site with a protected administration area and an Express/MongoDB API. Content such as projects, skills, blog posts, education, certificates, profile information, messages, analytics, media, and the downloadable CV can be managed without changing frontend source files.

## Contents

- [Screenshots](#screenshots)
- [Highlights](#highlights)
- [Engineering highlights](#engineering-highlights)
- [Architecture](#architecture)
- [Technology](#technology)
- [Getting started with Docker](#getting-started-with-docker)
- [Local development without Docker](#local-development-without-docker)
- [Environment variables](#environment-variables)
- [Available commands](#available-commands)
- [Testing and quality checks](#testing-and-quality-checks)
- [Application routes](#application-routes)
- [API areas](#api-areas)
- [Project structure](#project-structure)
- [Deployment](#deployment)
- [Security](#security)
- [Roadmap](#roadmap)
- [Changelog](#changelog)
- [Contributing](#contributing)

## Screenshots

| Home (dark) | Home (light) |
| --- | --- |
| ![The home page in the dark theme](docs/readme/home-dark.webp) | ![The home page in the light theme](docs/readme/home-light.webp) |
| **Blog** | **A project page** |
| ![The blog listing with search and tag filters](docs/readme/blog-dark.webp) | ![A project detail page](docs/readme/project-dark.webp) |
| **Admin: overview** | **Admin: blog panel** |
| ![The admin overview with content counts](docs/readme/admin-overview.webp) | ![The admin blog panel listing posts](docs/readme/admin-blog.webp) |

Public pages are from the live site. The admin screenshots use the throwaway end-to-end test database (`portfolio_e2e`) and its demo content, never real data.

## Highlights

### Public portfolio

- Responsive portfolio landing page with sections for profile, skills, projects, education, certificates, and contact.
- Searchable project and blog views with detail pages and share metadata.
- Blog posts with publish dates, tags, reading-time information, view tracking, and content sections.
- Public CV download with a user-facing fallback page when the document is unavailable.
- Visitor totals, site statistics, sitemap generation, and privacy information.
- Seasonal visual effects, theme support, reduced-motion handling, lazy-loaded routes, and accessible navigation.

### Protected administration

- Dashboard with overview statistics and analytics.
- CRUD-style content management for projects, skills, skill categories, blog posts, profile/about content, education, and certificates.
- Contact-message inbox with search, sent replies, and email notifications.
- Password authentication with short-lived access tokens and rotating refresh sessions.
- Optional Google sign-in and WebAuthn/passkey authentication.
- Password reset, password history, password-strength checks, session management, and sign-in history.
- Media uploads through Cloudinary.
- Database backup downloads, restore workflow, and safety snapshots.
- Seasonal-effect configuration and site vocabulary management.

### Operational safeguards

- MongoDB migrations with status, dry-run, baseline, and idempotence verification commands.
- Helmet security headers, CORS allow-listing, request validation, body-size limits, rate limiting, structured errors, and upload restrictions.
- Separate development, test, and end-to-end database conventions.
- Unit tests, coverage thresholds, browser end-to-end tests, dependency audits, credential scanning, and CodeQL analysis in GitHub Actions.

## Engineering highlights

- **Two human approvals to production.** Merging to `master` runs CI again; `deploy.yml` then waits for an approval to apply database migrations (after printing a dry run) and a second approval to deploy both Vercel projects, followed by an automatic smoke test of the live site and API. Rollback has been rehearsed on both projects.
- **Migrations expand, then contract.** Numbered, idempotent scripts with a checksum guard; a field is removed only a release after the code stops reading it, and a removal refuses to run if it would destroy the only copy of anything.
- **Sign-in built to current standards** (OWASP ASVS, NIST SP 800-63B-4): passkeys (WebAuthn), Google sign-in and passwords for one owner; a 15-minute access token in memory and a rotating refresh token in an `httpOnly` `__Host-` cookie with reuse detection; revocable sessions, new-device alerts, a daily digest of failed sign-ins, breached-password checks and emailed codes for password changes.
- **Privacy by design.** The visitor counter stores daily totals only: no cookies and no IP addresses.
- **Tested in depth.** 3,204 frontend tests (Vitest), 1,832 backend tests (Jest, in-memory MongoDB per worker) and 94 browser tests (Playwright), with coverage thresholds and mutation testing for new guard logic.
- **Security automation.** `npm audit` blocks high and critical advisories, CodeQL runs the security-and-quality suite on every pull request and weekly, secret scanning with push protection is on, and Dependabot proposes grouped weekly updates that merge themselves when safe.
- **Free tiers only.** Vercel, MongoDB Atlas M0, Cloudinary and Resend; the domain is the only cost.

## Architecture

```mermaid
flowchart LR
  V[Visitor's browser] -->|parindragallage.com| CF[Cloudflare DNS]
  CF --> FE[Vercel: React site<br/>static files on a CDN]
  FE -->|api.parindragallage.com| BE[Vercel: Express API<br/>serverless functions]
  BE --> DB[(MongoDB Atlas<br/>portfolio_prod)]
  BE --> CL[Cloudinary<br/>pictures and CV]
  BE --> RS[Resend<br/>email]
  BE --> GO[Google OAuth<br/>optional sign-in]
  GH[GitHub Actions] -->|deploy.yml, after two approvals| FE
  GH --> BE
```

The repository is organized into two independently installable applications:

- `frontend/` — React 19 single-page application built with Vite. In production it is served by Vercel's CDN; the `Dockerfile` and `nginx.conf` are used only by the local Docker stack.
- `backend/` — Express 5 API using MongoDB and Mongoose. It runs as a Node.js service locally and as Vercel serverless functions in production, as described in the operational runbook.

Docker Compose exposes the frontend at `http://localhost:5173` and the backend at `http://localhost:5050`. Inside the Docker stack, Vite proxies `/api` to the backend container. Outside Docker there is no proxy: the frontend calls the absolute `VITE_API_URL`.

## Technology

| Area | Technologies |
| --- | --- |
| Frontend | React, React Router, Vite, Tailwind CSS, CSS Modules |
| Data fetching | Axios, TanStack Query |
| Frontend testing | Vitest, Testing Library, jsdom, Playwright |
| Backend | Node.js 24, Express 5, Mongoose 9 |
| Database | MongoDB 7 |
| Authentication | JWT sessions, Google OAuth, WebAuthn/passkeys, bcryptjs |
| Media | Cloudinary |
| Email | Resend |
| Containers | Docker, nginx, Docker Compose |
| Automation | GitHub Actions, npm audit, CodeQL, Dependabot |

The application is written in JavaScript and JSX. It is not currently a TypeScript codebase.

## Getting started with Docker

### Prerequisites

- Docker Desktop with Docker Compose
- Git

### Start the development stack

```bash
git clone https://github.com/Chami-02/My_Portfolio.git
cd My_Portfolio
docker compose up --build
```

Open:

| Service | URL |
| --- | --- |
| Portfolio frontend | http://localhost:5173 |
| Backend health check | http://localhost:5050/api/health |
| Mongo Express | http://localhost:8081 |
| MongoDB | `mongodb://localhost:27017` |

MongoDB data is persisted in the named Docker volume `mongo_data`.

Mongo Express is intended for local development only. Its credentials in `docker-compose.yml` are development credentials and must never be exposed publicly.

### Stop the stack

```bash
docker compose down
```

To remove the local database volume as well:

```bash
docker compose down -v
```

## Local development without Docker

Use Node.js 24, as required by both application manifests. Run the frontend and backend in separate terminals.

### 1. Configure the backend

```bash
cd backend
cp .env.example .env
npm ci
```

Set at least `MONGO_URI` and `JWT_SECRET` in `backend/.env`. Optional integrations remain disabled when their credentials are blank.

Start the API:

```bash
npm run dev
```

The backend listens on the port configured by `PORT` (the repository's development examples use port `5050`).

### 2. Configure the frontend

```bash
cd frontend
npm ci
```

The checked-in development environment points the frontend at `http://localhost:5050/api`. If you need a different API origin, set:

```bash
VITE_API_URL=http://localhost:5050/api
```

Start Vite:

```bash
npm run dev
```

### 3. Prepare content

For a new local database, use the backend migration and seed commands as appropriate:

```bash
cd backend
npm run migrate
npm run seed
```

Do not point local, test, or end-to-end commands at production data. The backend examples define separate database names for development (`portfolio_dev`), tests (`portfolio_test`), and browser tests (`portfolio_e2e`).

## Environment variables

### Frontend

The frontend uses the Vite-exposed variable below:

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_API_URL` | Yes for a non-proxy deployment | Base URL for the backend API, for example `https://api.example.com/api` |

Frontend variables are embedded into the browser build. Never put secrets in `VITE_*` variables.

### Backend

Copy [`backend/.env.example`](./backend/.env.example) to `backend/.env` for local development. The main settings are:

| Variable | Purpose |
| --- | --- |
| `NODE_ENV` | Runtime environment |
| `PORT` | API listening port |
| `MONGO_URI` | MongoDB connection string, including the intended database name |
| `JWT_SECRET` | Secret used for authentication and password-code signing |
| `ACCESS_TOKEN_TTL` | Short-lived access-token lifetime |
| `REFRESH_TOKEN_TTL_DAYS` | Refresh-session lifetime |
| `FRONTEND_URL` | Frontend origin used for redirects and passkey validation |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Optional Google OAuth credentials |
| `GOOGLE_REDIRECT_URI` | OAuth callback URL |
| `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | Optional media storage credentials |
| `CLOUDINARY_FOLDER` | Cloudinary folder prefix |
| `RESEND_API_KEY` | Optional email delivery credential |
| `TEST_MONGO_URI` | Optional: run the backend tests against a real MongoDB instead of the in-memory one (the database name is still forced to `portfolio_test`) |
| `CRON_SECRET` | Protects the scheduled daily sign-in digest route; leave blank locally to keep it off |
| `SEED_ADMIN_PASSWORD` | Password `npm run seed` gives the admin account. Required for any database that is not a throwaway (`_dev`, `_test`, `_e2e`, `_ci`); see `backend/.env.e2e.example` |

For browser end-to-end testing, use [`backend/.env.e2e.example`](./backend/.env.e2e.example) as the template. The E2E environment deliberately uses a separate database and keeps real email and Cloudinary credentials disabled.

Never commit `.env` files, production connection strings, OAuth secrets, API keys, or real credentials.

## Available commands

### Frontend

Run commands from `frontend/`.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production frontend bundle |
| `npm run preview` | Preview the production bundle locally |
| `npm run lint` | Run ESLint |
| `npm run test:run` | Run the Vitest suite once |
| `npm run test:coverage` | Run Vitest with coverage |
| `npm test` | Run Vitest in watch mode |
| `npm run test:e2e` | Run Playwright browser tests (refuses unless the backend is on an `e2e`/`test` database) |
| `npm run test:e2e:ui` | Open Playwright's interactive test runner |
| `npm run test:e2e:debug` | Run Playwright step by step with the inspector |
| `npm run check` | Run linting, coverage, and the production build |

### Backend

Run commands from `backend/`.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the API with Node's watch mode |
| `npm run dev:e2e` | Start the API on port 5055 against `portfolio_e2e`, for browser tests |
| `npm start` | Start the API |
| `npm run seed` | ⚠️ **Wipes** projects, skills, skill sections, blog posts, the profile, the admin user with its passkeys, sign-in history, rate-limit counts and vocabulary, then reseeds them (education and certificates too on throwaway databases) |
| `npm run seed:e2e` | Reseed the `portfolio_e2e` database |
| `npm run migrate` | Apply pending migrations |
| `npm run migrate:status` | Show migration status |
| `npm run migrate:dry` | Preview pending migration changes |
| `npm run migrate:baseline` | Mark the current database as the migration baseline |
| `npm run migrate:verify` | Verify migration idempotence (seeds and migrates a throwaway database; refuses `portfolio_test`, use `portfolio_ci`) |
| `npm test` | Run the Jest suite |
| `npm run test:watch` | Run Jest in watch mode |
| `npm run test:coverage` | Run Jest with coverage |
| `npm run test:atlas` | Run the Atlas-backed test mode |
| `npm run admin:password` | Set an administrator password interactively |
| `npm run docs:postman` | Rebuild the Postman collection from `openapi/openapi.yaml` (a test fails if you forget) |

## Testing and quality checks

The CI pipeline validates the application in layers:

1. Frontend linting, unit tests, coverage, and production build.
2. Backend Jest tests and coverage.
3. MongoDB-backed browser end-to-end tests with Playwright.
4. npm audit with a high-severity failure threshold.
5. Credential scanning.
6. Migration status and idempotence checks.
7. CodeQL JavaScript/TypeScript security analysis.

Run the most useful local checks before opening a pull request:

```bash
cd frontend
npm run check
npm run test:e2e

cd ../backend
npm test
MONGO_URI=mongodb://localhost:27017/portfolio_ci npm run migrate:verify
```

`npm run seed` deletes and rewrites content in whatever database `MONGO_URI` names, so never point it at real data. `npm run migrate:verify` leaves seeded data behind and refuses `portfolio_test` (the Jest suite's database); give it a database of its own such as `portfolio_ci`, as CI does.

The backend Jest suite is configured with global coverage thresholds of 70% statements, 60% branches, 70% functions, and 70% lines. Frontend Vitest coverage is configured with 70% statements, 55% branches, 70% functions, and 70% lines.

Some integration and E2E tests require MongoDB, browser dependencies, and the environment files described above.

## Application routes

### Public frontend routes

| Route | Purpose |
| --- | --- |
| `/` | Portfolio home page |
| `/projects` | Searchable project listing |
| `/projects/:slug` | Project detail page |
| `/blog` | Published blog listing |
| `/blog/:slug` | Blog post detail page |
| `/certificates` | Certificate listing |
| `/certificates/:slug` | Certificate detail view |
| `/privacy` | Privacy information |
| `/cv-unavailable` | CV availability fallback |
| `/admin/login` | Administrator sign-in |
| `/admin/forgot-password` | Password reset |
| `/admin/*` | Protected administration application |

### Backend health endpoints

```text
GET /
GET /api/health
```

`/api/health` reports the service status, runtime environment, timestamp, and connected database name. A `200` response with a null database value means the API process is reachable but the database connection is unavailable.

## API areas

**API documentation:** [api.parindragallage.com/api/docs](https://api.parindragallage.com/api/docs) is a read-only Swagger UI page covering every route: what it takes, what it returns, its errors, and whether it needs sign-in. It reads [`backend/openapi/openapi.yaml`](./backend/openapi/openapi.yaml) (OpenAPI 3.1), the one source of truth. A Jest guard fails whenever that file and the real routes disagree, in either direction.

**Postman:** import [`postman/Portfolio-API.postman_collection.json`](./postman/Portfolio-API.postman_collection.json) (all routes, one folder per area) and, for local work, `postman/environments/Local.environment.yaml`. Run **Auth → Sign in with email and password** once; every padlocked request then uses the saved `accessToken`. For production, set `baseUrl` to `https://api.parindragallage.com` and `origin` to `https://parindragallage.com`. The collection is generated, so don't edit it by hand: change the spec and run `npm run docs:postman`.

The Express API is grouped into route modules under [`backend/src/routes/`](./backend/src/routes/) and mounted from [`backend/src/routes/index.js`](./backend/src/routes/index.js):

```text
/api/projects
/api/skills
/api/skill-categories
/api/contact
/api/blog
/api/about
/api/auth
/api/resume
/api/vocabulary
/api/dashboard
/api/backup
/api/cron
/api/education
/api/certificates
/api/visits
/api/sitemap.xml
/api/site-numbers
```

Authentication, validation, rate limiting, caching, upload handling, database connection management, and error translation are applied through middleware in [`backend/src/middleware/`](./backend/src/middleware/).

## Project structure

```text
.
├── backend/
│   ├── openapi/             # openapi.yaml (the API description) + the docs page's settings
│   ├── src/
│   │   ├── config/          # Database, CORS, and Cloudinary configuration
│   │   ├── controllers/     # Request handlers
│   │   ├── middleware/      # Security, validation, uploads, rate limits
│   │   ├── migrations/      # Ordered MongoDB migrations
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # API route modules
│   │   ├── services/        # Email, storage, auth, sessions, backups
│   │   ├── utils/           # Shared backend helpers
│   │   ├── __tests__/       # Jest suites and in-memory MongoDB setup
│   │   ├── app.js           # Express application
│   │   ├── seed.js          # Demo/initial data (wipes what it seeds)
│   │   └── server.js        # Runtime entry point
│   └── scripts/             # Test runner, smoke test, migration checks, admin utilities
├── frontend/
│   ├── src/
│   │   ├── assets/          # Bundled images (hero, portrait, logo)
│   │   ├── components/      # Shared, layout, project, and admin UI
│   │   ├── data/            # Static portfolio data
│   │   ├── hooks/           # React hooks and query integration
│   │   ├── lib/             # The TanStack Query client
│   │   ├── pages/           # Public and admin pages
│   │   ├── providers/       # Theme, motion, and splash providers
│   │   ├── services/        # API service modules
│   │   ├── styles/          # Global styles and style tests
│   │   ├── test/            # Shared test setup and helpers
│   │   └── utils/           # UI and form helpers
│   ├── e2e/                 # Playwright scenarios
│   ├── public/              # Static assets
│   ├── Dockerfile           # Vite build + nginx runtime image
│   └── nginx.conf           # SPA fallback and security headers
├── docs/
│   ├── RUNBOOK.md           # Production operations and incident response
│   ├── design/              # Design references and prototypes
│   └── readme/              # Screenshots used in this README
├── postman/                 # Generated Postman collection + local environment
├── .github/
│   ├── workflows/           # CI, deployment, health checks, CodeQL, Dependabot auto-merge
│   └── dependabot.yml       # Weekly dependency updates
├── CHANGELOG.md             # Every release, newest first
├── LICENSE                  # MIT
└── docker-compose.yml       # Local frontend, backend, MongoDB, and Mongo Express
```

## Deployment

The production topology and operational procedures are documented in [`docs/RUNBOOK.md`](./docs/RUNBOOK.md).

The current deployment model is:

- Frontend hosted as the Vercel frontend project.
- Backend hosted as the Vercel API project.
- MongoDB Atlas for production persistence.
- Cloudinary for media and CV storage.
- Resend for transactional email.
- Cloudflare for DNS.
- GitHub Actions for CI, migration approval, deployment, and health checks.

Production changes should go through the pull-request workflow. The deployment workflow runs the tested build, provides migration review/approval steps, deploys the applications, and runs a smoke test.

## Security

- Do not commit environment files or secrets.
- Use a unique, high-entropy `JWT_SECRET` outside local development.
- Use separate databases for development, tests, E2E, and production.
- Keep Mongo Express disabled outside local development.
- Keep Cloudinary, OAuth, email, and database credentials in the deployment platform's secret store.
- Rotate credentials immediately if they are exposed; deleting a commit or message does not invalidate a leaked secret.
- Review [`docs/RUNBOOK.md`](./docs/RUNBOOK.md) for rollback, outage response, database restore, secret rotation, and administrator lockout procedures.

## Roadmap

Planned upgrades after the first release:

- **Visitor answers in the Messages panel:** when a visitor answers a reply, a copy also appears under the original message in the admin panel (today it reaches the owner's email only).
- **Light-theme upgrade:** a polish pass on the light theme, guided by visitor feedback.
- **Logo polish:** a refined logo and tab icon.

## Changelog

Every release is recorded in [CHANGELOG.md](./CHANGELOG.md) (Keep a Changelog, Semantic Versioning), with a matching [GitHub Release](https://github.com/Chami-02/My_Portfolio/releases) for each tag.

## Contributing

1. Create a focused branch from the default branch.
2. Keep frontend and backend changes scoped to the behavior being changed.
3. Add or update unit, integration, or E2E coverage for observable behavior.
4. Run the relevant checks locally.
5. Open a pull request and include:
   - What changed and why.
   - Any migration or environment-variable changes.
   - Test commands and results.
   - Deployment or rollback considerations.

Please do not include credentials, production data, database dumps, generated coverage output, or local environment files in commits.

## License

The **code** is licensed under the [MIT License](./LICENSE).

**Personal content is not:** the photographs, logo, share image, CV, blog post text, the screenshots in `docs/readme/` and the design in `docs/design/` are © Parindra Gallage, all rights reserved. Please don't reuse them.
