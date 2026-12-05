# AGENTS.md: instructions for AI coding agents

## Scope
Static three-language (kk/ru/en) personal website for TSIS #01. Do not add a back end, database, login, analytics, trackers, CDNs or npm dependencies.

## Commands
- Serve: `python -m http.server 8000`
- Static checks: `python tests/check_static.py` (must print PASS)
- Browser tests: `python tests/e2e_test.py http://localhost:8000/` (all must pass)

## Conventions
- Every visible string lives in `lang/kk.json`, `lang/ru.json`, `lang/en.json` with **identical keys**. HTML holds the Russian default text plus `data-i18n="key"` (or `data-i18n-attr="attr:key"`).
- Insert translated text with `textContent` only, never `innerHTML`.
- One `<h1>` per page; every `<img>` has `alt`; buttons have a text or `aria-label`.
- External links: `target="_blank" rel="noopener noreferrer"`.
- CSS: edit `css/styles.css` only; use the CSS variables in `:root`; mobile-first media queries; respect `prefers-reduced-motion`.
- Header/nav markup is duplicated in all 8 HTML files: change it everywhere.

## Content rules (privacy and truthfulness)
- Never publish grades, phone numbers, home or dormitory address, IIN, student ID, documents, health data, or other people's names or photos.
- Never invent achievements, skills or facts. Facts come only from `docs/T2_content_privacy_ethics.md`.
- Kazakh text must use Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) and be reviewed by the author.

## Acceptance criteria
See `docs/T1_requirements_backlog.md` (AC-01…AC-12). A change is done when static checks and browser tests pass and the page works at 360, 768 and 1366 px in all three languages.
