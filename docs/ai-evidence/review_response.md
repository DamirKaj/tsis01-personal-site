# Agentic review: full response (05.12.2026, Claude Code sub-agent, Claude Opus 5.5)

Code review of /home/user/site. I read all 8 pages, the CSS, the JS, the 3 language files, .htaccess, the tests and the T1/T2/T3/AGENTS docs. I changed no files. `python3 tests/check_static.py` prints PASS (8 pages, 165 keys). I also checked with a script that the key sets are identical in kk/ru/en, that every key used in the HTML/JS exists, that there are no unused keys, and that the Russian default text in the HTML matches ru.json exactly. The subject count (6+5+6+6+5 = 28) matches the "28 subjects" claim. None of the findings below are guesses: I checked each one in the code, and the contrast ratios were calculated.

**Findings**

1. **R-01: high, accessibility.** `css/styles.css:17-23` (dark `:root`) together with lines 41, 48, 52 and 88. In dark mode `--accent` becomes #5ec8bf, but `.btn-primary`, `.lang-btn[aria-pressed="true"]`, `.brand-mark` and `.skip-link` keep `color:#fff`.
   - White on #5ec8bf is **2.0:1**. On the hover colour #8fe0d8 it is **1.52:1**.
   - This fails NFR-03 (≥ 4.5:1) on the main buttons, the active language button and the skip link for every visitor with a dark OS theme. Light mode is fine (6.09:1).
   - Fix: add a `--on-accent` variable that is #fff in light mode and dark (e.g. #0b1f1e, about 10:1) in dark mode, and use it in those four rules.

2. **R-02: medium, accessibility / bug.** `404.html:5` (`<base href="/">`) together with `404.html:18` (skip link `href="#main"`).
   - Because of the base element, `#main` resolves to `/#main`. Pressing the skip link on the 404 page (served at a missing URL, or at /404.html itself) therefore navigates to the home page instead of jumping to the content. This breaks AC-10 on that page.
   - Fix: drop `<base>` and use root-absolute paths (`/css/styles.css`, `/js/...`, `/index.html`), or point the skip link at the full path (e.g. `href="/404.html#main"`) or move focus with JS.

3. **R-03: medium, requirements / truthfulness.** `index.html:47` (`home.lead`), `activities.html:57` (`act.projects.text`), `activities.html:75` (skills chips), and `meta.projects.desc` in all 3 JSON files.
   - These say "I write study and pet projects in Python, Java and Django" and list the skills SQL/HTML/CSS/JavaScript/Git.
   - T2 (P-11, C-08) only covers "GitHub profile and pet projects", Pharmacy_IS (multiple search) and Qazaqsha (translator). No languages or skills are recorded. AGENTS.md says "Facts come only from T2", and E-03 warns against AI-added skills.
   - Fix: have the author confirm each technology and add a "skills" row to the T2 inventory, or remove the unconfirmed ones.

4. **R-04: medium, requirements / usability.** `js/contact-form.js:9` (message ≤ 1000 characters) and `js/contact-form.js:58-60` (mailto).
   - Each Cyrillic or Kazakh character URL-encodes to 6 bytes (%D0%BF), so a 1000-character message gives a mailto URL of about 6 KB. Some Windows mail handlers and webmail protocol handlers truncate or reject URLs around 2 KB.
   - The status text "Opening your email app…" is set unconditionally, even when no mail client is configured. The user then gets no feedback and no fallback, which weakens AC-07.
   - Fix: lower the limit to about 300–500 characters, or check the encoded length. Also add a "Copy message" button (`navigator.clipboard.writeText`) and wording like "If nothing opened, write to remirearmost@gmail.com".

5. **R-05: medium, i18n / performance.** `js/i18n.js:71` and `js/i18n.js:101`.
   - Each page first renders in Russian. Only after the deferred script runs and `fetch(..., {cache:"no-cache"})` completes are kk/en applied. This causes a visible flash of Russian text and a `<title>` change on every navigation for KZ/EN visitors.
   - `no-cache` also forces a revalidation round-trip for the JSON on every page view.
   - Fix: add an early inline class (e.g. `html.i18n-pending main {visibility:hidden}`), removed in `apply()` with a timeout of about 1.5 s as a safety net. Use the default caching (or `max-age` via .htaccess) together with a version query (`lang/en.json?v=2`) instead of `no-cache`.

6. **R-06: low/medium, security.** `.htaccess:14-19`.
   - There is no Content-Security-Policy and no Strict-Transport-Security, although NFR-05 targets HTTPS and the site loads no third-party resources, so a strict policy is easy.
   - Fix: add `Header set Content-Security-Policy "default-src 'self'; script-src 'self' 'sha256-<hash of the inline js-class script>'; style-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self' mailto:; frame-ancestors 'self'"` and `Header set Strict-Transport-Security "max-age=31536000"`, or move the inline `classList.add("js")` snippet into a file.
   - Verify on InfinityFree afterwards, because mod_headers support varies there.

7. **R-07: low, accessibility.** Two labelling problems:
   - `activities.html:57`: the inline link text is just "Подробнее / Read more / Толығырақ", with no context (WCAG 2.4.4). Fix: use a dedicated key, e.g. "Все проекты / All projects / Барлық жобалар".
   - `index.html:55`: the visually hidden heading of the card grid reuses `nav.label` ("Основное меню / Main menu"), so screen readers announce a second "main menu" that is not a nav. Fix: add a `home.sections` key ("Разделы сайта / Site sections / Сайт бөлімдері").

8. **R-08: medium, i18n (Kazakh).** `lang/kk.json`:
   - Line 43 `footer.ai` "AI-көмекшінің (Claude) көмегімен" is a tautology ("with the help of the AI helper"). Suggest "Сайт AI-ассистент (Claude) көмегімен жасалды, автор тексерді."
   - Line 23 `con.form.name` "Аты" (his/her name) does not match "Сіздің email". Use "Атыңыз".
   - Lines 15 and 55 "Python, Java және Django арқылы ... жазамын" is a calque. Prefer "Python, Java және Django-мен ...".
   - Line 69 "Python, Java және Django-дағы" puts the case ending only on the last item. Prefer "Python, Java және Django негізіндегі оқу және жеке жобалар".
   - Line 8 "Бейне ойындар" is normally written as one word: "Бейнеойындар".
   - Lines 14 and 46 "старостасы" is a Russian loan word. It is acceptable in KBTU usage, but consider "1-корпус жетекшісі (старостасы)".
   - Per T2 R-02, all of these still need review by the author or a native speaker.

9. **R-09: low, i18n (RU/EN consistency).**
   - Line 3 of each JSON file (`act.cook.title`) has three different meanings: RU "Кулинария и ПП-рецепты" uses the slang abbreviation "ПП", which non-Russian readers will not understand; KK says "Cooking and proper nutrition"; EN "Cooking healthy recipes" is unnatural English. Unify as "Здоровое питание и кулинария / Healthy cooking / Пайдалы тағам әзірлеу".
   - `en.json:135/137` "Kazakh (Russian) Language" makes no sense to an English reader. Suggest "Kazakh Language (for Russian-medium groups)", or simply "Kazakh Language".

10. **R-10: low, maintainability.**
    - The header, nav and footer block (about 25 lines) is copied into all 8 HTML files and differs only by `aria-current`. `tests/check_static.py` does not check that the copies stay identical, so a future edit can silently drift.
    - Fix: add a static check that extracts `<header>…</header>` and `<footer>…</footer>` from each page, removes `aria-current="page"`, and asserts the results are identical. It should also assert that exactly one nav link per page (none on 404) has `aria-current` and that it points to the page's own file.

11. **R-11: low, compatibility.** `js/nav.js:22`: `matchMedia(...).addEventListener("change", ...)` throws on Safari < 14 (only `addListener` exists there). Because it runs inside the DOMContentLoaded handler after the toggle is wired, the menu still works, but the error is logged.
    - Fix: `var mq = matchMedia("(min-width: 900px)"); (mq.addEventListener ? mq.addEventListener("change", f) : mq.addListener(f));`

**Overall assessment:** The codebase is clean, small and well matched to its requirements: no frameworks or trackers, translation via `textContent` only, identical keys across kk/ru/en, and good semantics and keyboard support. The main issues to fix before release are the dark-mode contrast failure (R-01), the broken 404 skip link (R-02), the unconfirmed technology claims (R-03), and a native-speaker pass over the Kazakh strings (R-08).
