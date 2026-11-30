# thunderbird-pushover_notifier

Thunderbird add-on (MV3, Thunderbird 140+) that sends a Pushover notification for new mail. Plain JavaScript ES
modules, no build step; released as an `.xpi` on GitHub Releases. README.md is the user and developer overview.

## Commands

```
npm ci --no-audit --no-fund
npm test           # unit tests (node --test, tests/*.test.mjs)
npm run lint       # ESLint (eslint.config.mjs), then scripts/lint.mjs: web-ext lint, warnings fail except the Firefox-only ones
npm run format     # Prettier (.prettierrc); format:check only checks, lint:fix applies ESLint fixes
npm run build      # web-ext-artifacts/pushover-notifier-<version>.xpi
scripts/e2e.sh     # e2e in real Thunderbird builds in Docker (TB_BUILDS="latest:de"), log + screenshots in $ARTIFACTS
scripts/docs-screenshots.sh [dir]   # regenerates docs/screenshots/ from the e2e run
```

## Layout

- `background.js` - event page: new mail in, queue, Inbox check, notifications
- `modules/` - settings, formatting, mail helpers, Pushover client, i18n (pure parts unit-tested in `tests/`)
- `options/` - the settings page; `_locales/` - en, de
- `tests/e2e/` - Docker + Marionette e2e (POP3/IMAP servers, Pushover mock); coverage map `tests/e2e/COVERAGE.md`
- `scripts/` - lint, e2e and screenshot wrappers

## Conventions

- Commit subjects `Area: what changed` (`Docs:`, `Lint:`, `Release x.y.z: ...`).
- Unit tests (node:test) cover the pure modules; behaviour in Thunderbird goes into the e2e scenarios
  (`tests/e2e/e2e.mjs`) and its row in `tests/e2e/COVERAGE.md`.

## Invariants

- The `.xpi` holds only the add-on files and `LICENSE`: every other root file goes into `webExt.ignoreFiles` in
  `package.json` (web-ext packs the whole directory).
- Keys and mail contents are never logged (the e2e suite checks the console).
- The e2e suite upgrades from the last 1.x release (commit `afb8089`) first, so CI checks out with `fetch-depth: 0`.
