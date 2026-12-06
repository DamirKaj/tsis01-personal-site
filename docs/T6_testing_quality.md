# T6. Testing, Security and Quality

**Version:** 0.1 · **Date:** 05.12.2026
Automated tests live in `tests/`: `check_static.py` (static checks) and `e2e_test.py` (16 browser tests with Playwright + Chrome). Screenshots: `docs/screenshots/` (desktop 1366 px and mobile 360 px, all three languages).

## 1. Test Environment

| Item | Local run | Deployed run |
|------|-----------|--------------|
| Date | 05.12.2026 | *(after deployment)* |
| Server | `python -m http.server 8000` | InfinityFree, HTTPS |
| Browser | Google Chrome (headless, Playwright) | Chrome, Firefox, Edge, Safari iOS (manual) |
| Viewports | 360×740, 768×900, 1366×900 | Real phone + laptop |

## 2. Requirements Traceability

| AC | Requirement(s) | Test(s) | Local result | Deployed result |
|----|----------------|---------|--------------|-----------------|
| AC-01 Switch to KZ changes texts, title, lang | FR-02, NFR-08 | TC-03, TC-04, TC-12 | PASS | |
| AC-02 Language remembered | FR-03 | TC-05 | PASS | |
| AC-03 Education content | FR-04, FR-11 | TC-02, TC-04, MT-01 | PASS | |
| AC-04 Subjects by semester, no grades | FR-05 | TS-01, MT-01 | PASS | |
| AC-05 GitHub links open safely | FR-07 | TC-13, TS-07, MT-03 | PASS | |
| AC-06 Form errors in current language | FR-10 | TC-08 | PASS | |
| AC-07 Valid form opens mail app | FR-10 | TC-09, MT-04 | PASS | |
| AC-08 Privacy statement, no phone/address | FR-09, NFR-04 | TC-14, TS-08 | PASS | |
| AC-09 360 px: no horizontal scroll, hamburger | FR-11, NFR-01 | TC-06 | PASS | |
| AC-10 Keyboard focus visible and ordered | NFR-03 | TC-11 | PASS | |
| AC-11 Images have alt | NFR-03 | TC-12, TS-05 | PASS | |
| AC-12 Activities and plans content | FR-06, FR-08 | TC-04, MT-01 | PASS | |
| — Pages load, no missing assets | DoD | TC-01, TS-04 | PASS | |
| — 404 page | FR-12 | TC-15 | PASS | |
| — Graceful failure of language files | NFR-05 | TC-16 | PASS | |
| — XSS-safe output | NFR-05 | TC-10 | PASS | |
| — 768/1366 px layouts | NFR-01 | TC-07 | PASS | |
| — HTTPS + UTF-8 on host | NFR-05, NFR-08 | DT-01, DT-02 | — | |
| — Lighthouse ≥ 90 a11y, ≥ 85 perf | NFR-03, NFR-06 | DT-03 | — | |

## 3. Test Catalogue

**Automated browser tests (`tests/e2e_test.py`)**

| ID | Test | Category |
|----|------|----------|
| TC-01 | All 7 pages and assets return HTTP 200 | Links / deployed check |
| TC-02 | Menu reaches every page, `aria-current` correct | Navigation |
| TC-03 | KZ switch: texts, `<title>`, `html lang` | Language switching |
| TC-04 | EN and RU headings on every page | Language switching |
| TC-05 | Language persists (localStorage, `?lang=` on links) | Language switching |
| TC-06 | 360 px: no horizontal scroll; hamburger opens/closes (Esc) | Responsive |
| TC-07 | 768 / 1366 px: no horizontal scroll | Responsive |
| TC-08 | Empty form → 3 errors in KZ, re-translated to EN | Forms / validation |
| TC-09 | Invalid email rejected; valid input → mailto | Forms |
| TC-10 | HTML in input is not rendered (XSS) | Security |
| TC-11 | Skip link first, visible focus, language buttons reachable | Accessibility |
| TC-12 | One h1, lang set, labelled buttons, alt on images | Accessibility |
| TC-13 | External links `https` + `noopener` | Links / security |
| TC-14 | Privacy statement present, no phone number | Privacy |
| TC-15 | Unknown URL → 404 page | Error handling |
| TC-16 | Language file fails (HTTP 500) → Russian default stays | Error handling |

**Static checks (`tests/check_static.py`)**: TS-01 identical keys in kk/ru/en · TS-02 no empty or untranslated KZ strings, Kazakh letters present · TS-03 every `data-i18n` key exists · TS-04 internal links resolve · TS-05 `<img>` has alt · TS-06 lang, UTF-8, one h1 · TS-07 `target=_blank` has noopener · TS-08 no secrets or phone numbers.

**Manual and deployed tests (to run after deployment)**

| ID | Test | Result |
|----|------|--------|
| DT-01 | `http://` redirects to `https://`, padlock valid | |
| DT-02 | Kazakh letters (ә ғ қ ң ө ұ ү һ і) render on the host | |
| DT-03 | Lighthouse mobile: Accessibility, Performance, Best Practices | |
| DT-04 | `python tests/e2e_test.py https://<subdomain>/` | |
| MT-01 | User test with another person (task: "find Damir's school, switch to Kazakh, find how to get in touch") | |
| MT-02 | Browser compatibility: Chrome, Firefox, Edge, Safari iOS | |
| MT-03 | Click every GitHub/Telegram link on the live site | |
| MT-04 | Send a real test message via the form | |

## 4. Defects and Corrections

| ID | Found by | Defect | Correction | Status |
|----|----------|--------|------------|--------|
| D-01 | TC-09 (first run) | Test tried to redefine `window.location`, which browsers forbid | Removed the hack; test checks status text instead | Fixed |
| D-02 | TC-11 (first run) | Test failed after Tab wrapped to `<body>` | Loop stops at `<body>` | Fixed |
| D-03 | Content review | AI-written project descriptions were guesses based on repository names | Replaced with real descriptions; book_catalog_project removed | Fixed |
| D-04 | Design review | 404 page served from a sub-path would lose relative CSS/JS paths | `<base href="/">` in 404.html | Fixed |
| D-05…D-13 | Agentic review (T7) | Dark-mode contrast, 404 skip link, long mailto URLs, Kazakh phrasing, missing CSP/HSTS, Safari matchMedia, link text | See T7 table | Fixed

## 5. Security and Dependability Review

| Area | Status |
|------|--------|
| HTTPS | `.htaccess` redirects HTTP → HTTPS; free InfinityFree SSL (verify DT-01) |
| Input validation | Name 2–60, email pattern ≤ 120, message 10–1000 characters; `novalidate` + own accessible messages |
| Output encoding | Translations and errors inserted via `textContent`; mailto parts via `encodeURIComponent` (TC-10) |
| Secrets | None in the repository; `.gitignore` blocks `.env`, keys and FTP credentials; TS-08 scans for them |
| Authentication | Not used (no restricted content) |
| Third-party code | None: no CDN, no npm packages, no analytics |
| Headers | `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`; `Options -Indexes` |
| Graceful failure | Russian text stays when JSON fails (TC-16); site readable without JS (menu shown open) |
| Backup | Source in GitHub (public) plus a local clone; release tag at launch |
