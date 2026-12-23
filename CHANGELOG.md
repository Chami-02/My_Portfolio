# Changelog

Every release of parindragallage.com is recorded here, newest first.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and
version numbers follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html):
MAJOR.MINOR.PATCH, where a PATCH fixes something, a MINOR adds something, and a
MAJOR changes something people relied on. Each release has a matching git tag
(`v1.0.0`), created on the commit that went live.

## [Unreleased]

## [1.1.0] - 2026-12-23

### Added

- Pages open their connections to the API and to the picture server earlier,
  so the project and certificate lists show a little sooner on phones.
- `api.parindragallage.com/api/health` now says which version is live: its
  `commit` field is the first 7 characters of the deployed commit.
- API documentation at `api.parindragallage.com/api/docs`: every route, what it
  takes and returns, its errors and whether it needs sign-in (OpenAPI 3.1,
  shown with Swagger UI, read-only). A test fails if the docs and the real
  routes ever disagree.
- A complete Postman collection, generated from the same description, replacing
  the old partial one.

### Fixed

- GitHub's code scanner reported 120 routes as having no rate limit. Every
  route was limited all along; the scanner couldn't see it after the routes
  were wired up in a loop. Each route group is now attached by name again, and
  a test checks that list against the API documentation's.
- Safe dependency updates that the robot merges now deploy like any other
  merge (they used to wait for the next human merge).
- Dependency updates merged by the robot from 19 to 21 December (Vite, the
  site's patch updates, the test tools) go live with this release.

### Removed

- The old copies of sent replies kept inside each message (replaced by
  Messages → SENT in 1.0.0) are removed from the database. A reply that exists
  only in an old copy is never deleted: the change refuses and stops the deploy.
- An unused class-name helper and two empty placeholder files.
- Unused files and styles: Postman app settings, early placeholder data, the
  starter README, an old screenshot, a test command that could not run, and
  four unused style rules.

## [1.0.1] - 2026-12-16

### Fixed

- A hand-picked seasonal effect now ends at the next season change, so a
  forgotten choice can no longer stop the snow from starting.
- Safe dependency updates merge themselves again (GitHub had started blocking
  the trigger the auto-merge used).

### Security

- Updated the database libraries and `cross-spawn` to versions without known
  critical or high advisories.
- Updated every package Dependabot proposed in December, including `helmet` 9.
- Section names in the admin panel can no longer slow the API down with a
  crafted input (a ReDoS warning from code scanning).
- The test tools' `glob` and `minimatch` moved to fixed versions, so no
  dependency advisory remains open.

## [1.0.0] - 2026-11-07

The first public release.

### Added

- **The site:** home page with hero, about, skills, projects, education and
  certificates, blog teaser and contact form, in dark and light themes, on
  phones, tablets and desktops.
- **Blog:** posts written in sections, search across whole posts, tag filters,
  reading time, and read counts.
- **Projects and certificates:** their own search pages and a page per item.
- **Contact:** messages are stored and emailed to the owner; the owner can reply
  from the site's own address.
- **Sent replies:** every reply sent from the admin panel is listed under
  Messages → SENT, kept even when the message it answered is deleted, and can
  be searched and deleted there.
- **Admin panel** at `/admin`: every section of the site is edited here.
  Changes are staged and go live only on SAVE; new items start as drafts.
- **Analytics:** a private dashboard and a public numbers box, from a visitor
  counter that stores daily totals only (no cookies, no IP addresses).
- **Seasonal effects:** snow in December, leaves and bats around Halloween.
- **Search engines:** sitemap, `robots.txt`, per-page titles and descriptions,
  and a link-preview card.
- **Privacy page** at `/privacy`.

### Security

- Sign-in by password, Google or passkey, for the owner only.
- Short-lived access tokens, with the refresh token in an `httpOnly` cookie.
- New passwords are checked for length, strength and known data breaches;
  password change and reset need a code sent by email.
- Active sessions and sign-in history, alerts for a new device, and a daily
  digest of failed sign-ins.
- Rate limits on every sign-in and form, counted in the database.
- Security headers and a strict Content Security Policy.
- Backup and all-or-nothing restore, behind the password.

### Operations

- Every change passes automated checks before it can merge.
- Production deploys go through two human approvals (database changes, then
  code), followed by an automatic smoke test.
- An hourly health check of the live site.
- Written runbook: [`docs/RUNBOOK.md`](docs/RUNBOOK.md).

[Unreleased]: https://github.com/Chami-02/My_Portfolio/compare/v1.1.0...HEAD
[1.1.0]: https://github.com/Chami-02/My_Portfolio/compare/v1.0.1...v1.1.0
[1.0.1]: https://github.com/Chami-02/My_Portfolio/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/Chami-02/My_Portfolio/releases/tag/v1.0.0
