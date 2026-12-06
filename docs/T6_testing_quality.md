# T6. Testing, Security and Quality

**Version:** 1.0 · **Dates:** 05.12.2026 (local), 06.12.2026 (deployed)
Automated tests live in `tests/`: `check_static.py` (static checks) and `e2e_test.py` (16 browser tests with Playwright + Chrome). Screenshots: `docs/screenshots/` (desktop 1366 px and mobile 360 px, all three languages).

## 1. Test Environment

| Item | Local run | Deployed run |
|------|-----------|--------------|
| Date | 05.12–06.12.2026 | 06.12.2026 |
| Server | `python -m http.server 8000` | InfinityFree, https://damir.infy.click/ |
| Browser | Google Chrome (headless, Playwright) | Google Chrome via Playwright on my laptop (Windows) + manual checks |
| Viewports | 360×740, 768×900, 1366×900 | Real phone + laptop |

## 2. Requirements Traceability

| AC | Requirement(s) | Test(s) | Local result | Deployed result |
|----|----------------|---------|--------------|-----------------|
| AC-01 Switch to KZ changes texts, title, lang | FR-02, NFR-08 | TC-03, TC-04, TC-12 | PASS | PASS |
| AC-02 Language remembered | FR-03 | TC-05 | PASS | PASS |
| AC-03 Education content | FR-04, FR-11 | TC-02, TC-04, MT-01 | PASS | PASS |
| AC-04 Subjects by semester, no grades | FR-05 | TS-01, MT-01 | PASS | PASS |
| AC-05 GitHub links open safely | FR-07 | TC-13, TS-07, MT-03 | PASS | PASS |
| AC-06 Form errors in current language | FR-10 | TC-08 | PASS | PASS |
| AC-07 Valid form opens mail app | FR-10 | TC-09, MT-04 | PASS | PASS |
| AC-08 Privacy statement, no phone/address | FR-09, NFR-04 | TC-14, TS-08 | PASS | PASS |
| AC-09 360 px: no horizontal scroll, hamburger | FR-11, NFR-01 | TC-06 | PASS | PASS |
| AC-10 Keyboard focus visible and ordered | NFR-03 | TC-11 | PASS | PASS |
| AC-11 Images have alt | NFR-03 | TC-12, TS-05 | PASS | PASS |
| AC-12 Activities and plans content | FR-06, FR-08 | TC-04, MT-01 | PASS | PASS |
| — Pages load, no missing assets | DoD | TC-01, TS-04 | PASS | PASS |
| — 404 page | FR-12 | TC-15 | PASS | PASS |
| — Graceful failure of language files | NFR-05 | TC-16 | PASS | PASS |
| — XSS-safe output | NFR-05 | TC-10 | PASS | PASS |
| — 768/1366 px layouts | NFR-01 | TC-07 | PASS | PASS |
| — HTTPS + UTF-8 on host | NFR-05, NFR-08 | DT-01, DT-02 | — | PASS |
| — Lighthouse ≥ 90 a11y, ≥ 85 perf | NFR-03, NFR-06 | DT-03 | PASS (100/100) | |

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
| DT-01 | HTTPS: valid certificate (*.infy.click wildcard, ZeroSSL, valid to 02.02.2027); in Chrome `http://` ends on `https://` after the host's browser check; CSP header active (the browser blocked `eval`, see D-15) | PASS (06.12) |
| DT-02 | Kazakh letters (ә ғ қ ң ө ұ ү һ і) render on the host; form errors shown in Kazakh | PASS (06.12, deployed screenshots) |
| DT-03 | Lighthouse mobile (Kazakh version, all 8 pages): Performance 99–100, Accessibility 100, Best Practices 100, SEO 100 | PASS (local build, after D-14) |
| DT-04 | `python tests/e2e_test.py https://damir.infy.click/` | 14/16 on first run → 16/16 after D-15 test fix |
| MT-01 | User test with another person, Amina (task: "find Damir's school, switch to Kazakh, find how to get in touch"). Feedback: "I found everything, the site is convenient and fast, found it all in 10 seconds." | PASS (06.12) |
| MT-02 | Laptop Chrome (Playwright, 16/16) and phone browser. On the phone the address opened over plain `http://` and showed "Not secure" (see L-02) | PASS with limitation |
| MT-03 | Click every GitHub/Telegram link on the live site | FAIL → fixed (D-16) |
| MT-04 | Send a real test message via the form | PASS (mail app opened with the message) |

## 4. Defects and Corrections

| ID | Found by | Defect | Correction | Status |
|----|----------|--------|------------|--------|
| D-01 | TC-09 (first run) | Test tried to redefine `window.location`, which browsers forbid | Removed the hack; test checks status text instead | Fixed |
| D-02 | TC-11 (first run) | Test failed after Tab wrapped to `<body>` | Loop stops at `<body>` | Fixed |
| D-03 | Content review | AI-written project descriptions were guesses based on repository names | Replaced with real descriptions; book_catalog_project removed | Fixed |
| D-04 | Design review | 404 page served from a sub-path would lose relative CSS/JS paths | `<base href="/">` in 404.html | Fixed |
| D-05…D-13 | Agentic review (T7) | Dark-mode contrast, 404 skip link, long mailto URLs, Kazakh phrasing, missing CSP/HSTS, Safari matchMedia, link text | See T7 table | Fixed
| D-14 | Lighthouse | On mobile the logo link had no accessible name (the name text was `display:none`) | Name text is visually hidden instead of removed | Fixed |
| D-15 | DT-04 (deployed) | Live tests: our CSP blocked Playwright's `eval`, and the language JSON arrives ~0.3 s later than locally | Test browser uses `bypass_csp`; tests wait for the requested `lang` | Fixed (tests only) |
| D-16 | MT-03 (manual, deployed) | GitHub links to Pharmacy_IS and Qazaqsha returned 404: they are private team repositories | Cards now say "private team repository"; one link to my public GitHub profile; AC-05 updated | Fixed |
| D-17 | TC-03/04/05/14/16 after redesign | New uppercase headings (`text-transform`) changed `innerText`, so text comparisons failed | Tests compare `textContent` (the real text) instead | Fixed (tests only) |
| L-02 | MT-02 (phone) | The HTTP→HTTPS redirect only happens after InfinityFree's JavaScript browser check, so a phone browser that opens `http://` from history or an in-app browser can stay on HTTP | Link and documents always use `https://damir.infy.click/` | Hosting limitation |
| L-01 | curl on the host | InfinityFree answers non-browser clients with a JavaScript "browser check" page, so `curl` cannot see headers or the HTTP→HTTPS redirect | Checked in a real browser instead | Hosting limitation |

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
