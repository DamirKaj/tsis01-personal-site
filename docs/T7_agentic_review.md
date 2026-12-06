# T7. AI Workflow and Agentic Code Review

**Date:** 05.12.2026 · **Reviewer agent:** Claude (Claude Code sub-agent, model Claude Opus 5.5), read-only access to the repository.
Exact prompt and full response: `docs/ai-evidence/review_prompt.md`, `docs/ai-evidence/review_response.md`.

## 1. Context engineering

The review prompt did not just say "review my code". It gave the agent:
- the requirement documents with stable IDs (T1: FR/NFR/AC, T2: privacy rules, T3: architecture) and AGENTS.md;
- a repository map (pages, CSS, each JS file, language files, .htaccess, tests);
- constraints (InfinityFree free plan, no PHP mail, no frameworks or third-party scripts);
- the expected output format (ID, severity, category, file:line, problem, fix) and the rule "verify each claim, do not invent issues".

## 2. Findings and decisions

I checked every finding myself in the code before deciding.

| ID | Finding (short) | Severity | Decision | What I did / why | Evidence |
|----|-----------------|----------|----------|------------------|----------|
| R-01 | Dark mode: white text on light teal buttons, contrast 2.0:1 | High | **Accepted** | Added `--on-accent` variable (white in light mode, #0b1f1e in dark mode) for primary buttons, active language button, brand mark, skip link | `css/styles.css`; contrast now ≈ 10:1 |
| R-02 | 404 page: `<base href="/">` makes skip link jump to home page | Medium | **Accepted** | Skip link on 404 points to `/404.html#main` | `404.html`; TC-11, TC-15 pass |
| R-03 | Skills chips (SQL, HTML, CSS, JavaScript, Git) not confirmed in T2 | Medium | **Corrected** | Instead of removing the list, I checked each technology myself and confirmed it (Python, Java, Django from my projects; SQL, HTML, CSS, JavaScript from Databases and Web Development; Git from GitHub use) and added it to T2 as P-20 | `activities.html`, T2 |
| R-04 | 1000-character Cyrillic message → ~6 KB mailto URL may be cut; no fallback if no mail app | Medium | **Corrected** | Agent suggested a clipboard "Copy" button. I chose a simpler fix: limit 500 characters and a note with the direct email address. Clipboard API needs extra permissions/HTTPS handling and adds code for little benefit | `js/contact-form.js`, `con.form.note` |
| R-05 | Flash of Russian text before KZ/EN loads; hide `<main>` until loaded | Medium | **Rejected** | Hiding content until JSON loads would show a blank page if JavaScript or the JSON request fails, which breaks graceful failure (TC-16, NFR-05) and no-JS reading. The flash is short on a small JSON file; `no-cache` only costs a conditional 304 request | TC-16 passes |
| R-06 | No CSP / HSTS headers | Low/Med | **Accepted** | Added `Strict-Transport-Security` and a strict `Content-Security-Policy` with a SHA-256 hash for the one inline script | `.htaccess`; to verify on InfinityFree (DT-01) |
| R-07 | "Read more" link without context; hidden heading reused "Main menu" | Low | **Accepted** | New keys `all.projects`, `home.sections` in 3 languages | `activities.html`, `index.html` |
| R-08 | Kazakh phrasing: "AI-көмекшінің көмегімен", "Аты", "арқылы", "Бейне ойындар" | Medium | **Accepted** (partly) | Fixed footer, "Атыңыз", "Django-мен", "Бейнеойындар", "Django негізіндегі". **Rejected** the suggestion to replace "старостасы": it is the term used in KBTU dormitories and in my glossary | `lang/kk.json` |
| R-09 | "ПП" slang, unnatural "Cooking healthy recipes", unclear "Kazakh (Russian) Language" | Low | **Accepted** | "Здоровое питание и кулинария / Пайдалы тағам әзірлеу / Healthy cooking"; "Kazakh Language (for Russian-medium groups)" | `lang/*.json` |
| R-10 | Header/footer copied in 8 files with no check | Low | **Accepted** | New static check T-S9: header/footer identical, exactly one correct `aria-current` | `tests/check_static.py` |
| R-11 | `matchMedia().addEventListener` throws on Safari < 14 | Low | **Accepted** | Fallback to `addListener` | `js/nav.js` |

**Summary:** 8 accepted (R-01, R-02, R-06, R-07, R-08, R-09, R-10, R-11), 2 corrected (R-03, R-04), 1 rejected (R-05) plus one rejected sub-suggestion in R-08.

After the changes: `check_static.py` PASS, browser tests 16/16 PASS.
