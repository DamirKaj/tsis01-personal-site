# Damir Kaiyrzhanov: Personal Website (TSIS #01)

Personal website of a 3rd-year KBTU student (Information Systems), built for **Software Engineering, TSIS #01** through a documented vibe-coding workflow.

- **Languages:** Kazakh (`kk`), Russian (`ru`), English (`en`)
- **Stack:** static HTML5 + CSS3 + vanilla JavaScript, no framework, no build step, no back end
- **Hosting:** InfinityFree (free subdomain, HTTPS)
- **Live URL:** _to be added after deployment_
- **AI assistant:** Claude (Claude Code, model Claude Opus 5.5)

## Pages

| Page | File | Content |
|------|------|---------|
| Home | `index.html` | Short introduction, language selector, links to sections |
| Education | `education.html` | KBTU, programme 6B06101 Information Systems, School No. 64 (Aralsk) |
| Subjects | `subjects.html` | 28 subjects, semesters 1–5, short descriptions, no grades |
| Activities | `activities.html` | Head of dormitory building 1, student council, hobbies, skills |
| Projects | `projects.html` | Pharmacy_IS, book_catalog_project, Qazaqsha (GitHub links) |
| Plans | `plans.html` | Career, community and language goals |
| Contact | `contact.html` | Email, Telegram, GitHub, validated form (mailto), privacy statement |
| 404 | `404.html` | Not-found page |

## Repository structure

```
├── *.html              8 pages (markup + data-i18n keys, Russian default text)
├── css/styles.css      all styles (mobile-first, CSS variables, dark mode)
├── js/i18n.js          language loading/switching, localStorage, ?lang= links
├── js/nav.js           mobile hamburger menu
├── js/contact-form.js  form validation + mailto
├── js/animations.js    scroll-reveal (respects prefers-reduced-motion)
├── lang/{kk,ru,en}.json  all site texts, identical keys
├── img/favicon.svg
├── .htaccess           HTTPS redirect, UTF-8, 404 page, security headers
├── tests/              static checks + Playwright browser tests
└── docs/               T1–T3 documents, Mermaid diagrams, AI log (Russian drafts in docs/ru)
```

## Run locally

`fetch()` of the JSON files does not work from `file://`, so use a local server:

```bash
python -m http.server 8000
# open http://localhost:8000/
```

## Tests

```bash
python tests/check_static.py                 # translation keys, links, alt, lang, secrets
pip install playwright                        # once
python -m playwright install chromium         # once
python tests/e2e_test.py http://localhost:8000/   # 16 browser tests
python tests/e2e_test.py https://<subdomain>/     # same tests on the deployed site
```

## Deployment (InfinityFree)

1. Create a free account and a free subdomain on InfinityFree.
2. Install the free SSL certificate in the control panel and wait until it is active.
3. Upload everything **except** `docs/`, `tests/`, `README.md`, `AGENTS.md`, `.git*` into `htdocs/` via the File Manager or FTP.
4. Open `https://<subdomain>/` and run the deployed-site tests.

## Privacy

No cookies, no analytics, no server-side storage. The contact form only opens the visitor's mail app. Grades, phone number, address and documents are deliberately not published (see `docs/T2_content_privacy_ethics.md`).

## Third-party components and licences

No third-party code, fonts or icons are bundled: the site uses the system font stack and its own SVG favicon. Game titles on the Activities page are mentioned as text only (trademarks of their owners).

## Licence

Code: MIT (see `LICENSE`). Personal texts: © 2026 Damir Kaiyrzhanov.
