# T3. Software Design and UML

**Version:** 0.2 (for Checkpoint #02) · **Date:** 05.12.2026
Editable diagram sources (Mermaid): `docs/diagrams/`. They render on GitHub or at https://mermaid.live.

---

## 1. Sitemap

Source: `diagrams/sitemap.mmd`

```mermaid
flowchart TD
    H["index.html<br/>Home"]
    H --> E["education.html<br/>Education"]
    H --> S["subjects.html<br/>Subjects (sem. 1–5)"]
    H --> A["activities.html<br/>Activities, achievements, hobbies"]
    H --> P["projects.html<br/>Projects"]
    H --> F["plans.html<br/>Plans"]
    H --> C["contact.html<br/>Contact + Privacy"]
    X["404.html<br/>Not found"] -.-> H
    L(("KZ / RU / EN switcher<br/>in the header of every page"))
    L -.-> H & E & S & A & P & F & C & X
```

Seven main pages plus a 404 page. All pages share one menu, so each page is one click away (NFR-02). The KZ/RU/EN switcher sits in the header of every page (FR-02).

| Page | Content | Requirements |
|------|---------|--------------|
| Home | Name, photo/initials, 2–3 sentences about me, buttons to sections | FR-01 |
| Education | KBTU, programme 6B06101, year; School No. 64, Aralsk; timeline | FR-04 |
| Subjects | Semesters 1–5 (cards/accordion), short subject descriptions | FR-05 |
| Activities | Head of dormitory building 1, student council, hobbies | FR-06 |
| Projects | Cards: name, description, stack, GitHub link | FR-07 |
| Plans | Internship/job, council in 4th year, English B2 | FR-08 |
| Contact | Email, Telegram, GitHub, form (mailto), privacy statement | FR-09, FR-10 |
| 404 | Message in 3 languages + link to Home | FR-12 |

## 2. Low-Fidelity Wireframes

### Desktop (≥ 1024 px)

```
+--------------------------------------------------------------------------+
| [DK] Damir Kaiyrzhanov Home Education Subjects Activities                   |
|                     Projects Plans Contact                [KZ][RU][EN]   |
+--------------------------------------------------------------------------+
|                                                                          |
|   +-----------+    Hi! / Привет! / Сәлем!                                |
|   |  photo /  |    I am a 3rd-year KBTU student, Information Systems.    |
|   | initials  |    I build projects with Python, Java and Django.        |
|   +-----------+    [ My projects ]  [ Contact me ]                       |
|                                                                          |
|   +----------------+  +----------------+  +----------------+             |
|   | Education      |  | Projects       |  | Activities     |             |
|   | KBTU, 6B06101  |  | 3 pet projects |  | Building head  |             |
|   | [More →]       |  | [More →]       |  | [More →]       |             |
|   +----------------+  +----------------+  +----------------+             |
|                                                                          |
+--------------------------------------------------------------------------+
| © 2026 Damir Kaiyrzhanov · GitHub · Privacy  Built with AI assistance    |
+--------------------------------------------------------------------------+
```

Subjects page (desktop): 2–3 column grid, one card per semester.
```
| Semester 1        | Semester 2        | Semester 3        |
| • Programming 1   | • Programming 2   | • Statistics      |
|   short description| • Calculus 2      | • Databases ...   |
```

### Mobile (360–767 px)

```
+------------------------------+
| [DK] Damir      [KZ RU EN] ☰|
+------------------------------+
|        +--------+            |
|        | photo  |            |
|        +--------+            |
|  Hi! I am a 3rd-year KBTU    |
|  Information Systems student.|
|  [   My projects   ]         |
|  [   Contact me    ]         |
|  +------------------------+  |
|  | Education          →   |  |
|  +------------------------+  |
|  | Projects           →   |  |
|  +------------------------+  |
|  | Activities         →   |  |
|  +------------------------+  |
+------------------------------+
| © 2026 · GitHub · Privacy    |
+------------------------------+

☰ open:
+------------------------------+
| [DK] Damir      [KZ RU EN] ✕|
| Home                         |
| Education                    |
| Subjects                     |
| Activities                   |
| Projects                     |
| Plans                        |
| Contact                      |
+------------------------------+
```

Contact page (both layouts): fields "Name", "Email", "Message" and a "Send" button; errors appear under the field (`aria-describedby`); the privacy statement is below the form.

## 3. UML Diagrams

### 3.1 Sequence diagram: language switching (`diagrams/sequence_language_switch.mmd`)

```mermaid
sequenceDiagram
    autonumber
    actor V as Visitor
    participant B as Browser (page.html)
    participant I as i18n.js
    participant LS as localStorage
    participant J as lang/kk.json (InfinityFree)

    V->>B: Opens a page
    B->>I: DOMContentLoaded → init()
    I->>I: lang = ?lang= from URL OR localStorage OR navigator.language OR "ru"
    I->>LS: getItem("lang")
    LS-->>I: "en" / null
    I->>J: fetch("lang/{lang}.json")
    J-->>I: key → text dictionary
    I->>B: replace textContent of [data-i18n], title, meta, alt, html lang
    V->>B: Clicks "KZ"
    B->>I: setLanguage("kk")
    I->>LS: setItem("lang", "kk")
    I->>J: fetch("lang/kk.json")
    alt file loaded
        J-->>I: dictionary
        I->>B: re-render texts, html lang="kk", update ?lang=kk
    else network error / missing key
        I->>B: keep current language, show default (RU) text
    end
```

### 3.2 Component diagram (`diagrams/component_diagram.mmd`)

```mermaid
flowchart LR
    subgraph Browser["Visitor's browser"]
        subgraph Pages["HTML pages (markup, data-i18n keys)"]
            idx[index.html]
            edu[education.html]
            sub[subjects.html]
            act[activities.html]
            prj[projects.html]
            pln[plans.html]
            con[contact.html]
            nf[404.html]
        end
        subgraph JS["js/"]
            i18n["i18n.js<br/>load dictionary, setLanguage(), applyTranslations()"]
            nav["nav.js<br/>hamburger menu, active item"]
            form["contact-form.js<br/>validation, mailto"]
            anim["animations.js<br/>IntersectionObserver (optional)"]
        end
        css["css/styles.css<br/>CSS variables, mobile-first"]
        store[("localStorage<br/>lang")]
    end
    subgraph Host["InfinityFree (static hosting, HTTPS)"]
        langs["lang/kk.json · ru.json · en.json"]
        assets["img/ · icons/ · fonts"]
        ht[".htaccess<br/>HTTPS redirect, 404, UTF-8"]
    end
    gh["GitHub (external project links)"]
    mail["Visitor's mail client (mailto:)"]
    tg["Telegram t.me/xRemi1"]

    Pages --> css
    Pages --> i18n & nav
    con --> form
    con --> tg
    i18n --> store
    i18n --> langs
    form --> i18n
    form --> mail
    prj --> gh
    Pages --> assets
```

An additional use-case diagram is in `diagrams/usecase.mmd` (UC-01…UC-07).

## 4. Architecture

**Type:** static multi-page website (HTML5 + CSS3 + vanilla JavaScript); no application server, no database, no authentication.

**Planned repository structure:**
```
/
├── index.html, education.html, subjects.html, activities.html,
│   projects.html, plans.html, contact.html, 404.html
├── css/styles.css
├── js/i18n.js, js/nav.js, js/contact-form.js, js/animations.js
├── lang/kk.json, lang/ru.json, lang/en.json
├── img/            (compressed images, favicon)
├── .htaccess       (HTTPS redirect, ErrorDocument 404, UTF-8 charset)
├── docs/           (T1–T8, diagrams/*.mmd, tests, screenshots)
├── README.md, AGENTS.md, LICENSE
```

**Components:**
- *Pages* hold only markup and keys such as `data-i18n="nav.home"`; Russian default text is written in the HTML, so the page works without JavaScript.
- *i18n.js* loads the dictionary and replaces `textContent` (never `innerHTML`, preventing XSS), plus `alt`, `aria-label`, `placeholder`, `<title>`, `<meta name="description">` and `<html lang>`.
- *nav.js* toggles the hamburger menu (`aria-expanded`) and marks the current page (`aria-current="page"`).
- *contact-form.js* validates input (required fields, email format, length ≤ 1000), shows messages from the current language dictionary, then opens `mailto:` with `subject`/`body` encoded by `encodeURIComponent`.
- *styles.css* is mobile-first with CSS variables (colours, spacing) and respects `prefers-reduced-motion`.

**Navigation:** the same header menu on every page; internal links keep the current language (`?lang=kk` is appended), so visitors do not get lost when switching pages (T5).

**Language switching:** priority order is the `?lang=` URL parameter → `localStorage.lang` → browser language (`kk`/`ru`/`en`) → `ru`. KZ/RU/EN are `<button>` elements with `aria-pressed`. Language codes follow ISO 639-1: `kk`, `ru`, `en`.

**Storage:** all content lives in JSON files in the repository (Git provides history and backup). The only data stored on the visitor's side is the chosen language in `localStorage`. Form messages are never stored.

**Security:** HTTPS (free InfinityFree SSL + redirect in `.htaccess`), no secrets in code, external links with `rel="noopener noreferrer"`, `textContent` instead of `innerHTML`, no third-party scripts or trackers.

## 5. Design Decisions and Trade-offs

| ID | Decision | Alternatives | Why chosen | Trade-off |
|----|----------|--------------|------------|-----------|
| DD-01 | Static HTML/CSS/JS without a framework | React/Vue, PHP, site builders (Tilda, Wix) | Free InfinityFree hosting with no build step or Node.js; fast loading; code is easy to explain at the defence | Header and menu are duplicated in 8 HTML files (handled with care and a navigation test) |
| DD-02 | Texts in one JSON file per language, applied via `data-i18n` | Three copies of the site (`/kk/`, `/ru/`, `/en/`); PHP templates | Content separated from markup (NFR-07); one structure for all languages; easy to check that every key is translated | `fetch` does not work from `file://`, so local testing needs `python -m http.server`; search engines mostly index the RU default |
| DD-03 | Multi-page site rather than a single page | One `index.html` with anchors | Meaningful `<title>` per page; matches "switch language from every main page"; easier to test | More files; full page reload on navigation |
| DD-04 | Contact form via `mailto:` without a server | PHP `mail()`, Formspree, Google Forms | `mail()` is unavailable on free InfinityFree; third-party services would receive visitors' data; mailto stores nothing (NFR-04) | Visitor needs a mail client, so the email address and Telegram are also shown as text |
| DD-06 | Visual theme "overgrown campus": dark background, moss-green accent, condensed uppercase headings, my own AI-generated background image (06.12, after Checkpoint #04) | Original light teal theme | Personal style (I like KBTU and post-apocalyptic games) while staying accessible | Image adds ~60–140 KB; text over the image needs a dark gradient to keep contrast ≥ 4.5:1 |
| DD-05 | No authentication | Login for "private" photos | No private content is published; a cosmetic login earns no credit | No restricted area (not required) |

## 6. Reused Components and Licences

| Component | Used for | Licence |
|-----------|----------|---------|
| Oswald 600 (self-hosted woff2, latin + cyrillic + cyrillic-ext for Kazakh letters) | Headings, buttons, menu | SIL Open Font License 1.1 |
| Background images `img/campus.webp`, `hall.webp`, `classroom.webp` (generated by me with Gemini; portrait in classroom blurred) | Home hero, page headers | Own |
| Lucide icons (menu, email, external link) | Header, contact | ISC |
| GitHub and Telegram icons from Simple Icons | Projects, contact, footer | CC0 1.0 (trademarks used only as links) |
| CSS framework | Not used (own CSS) | — |
| Own site code | Whole repository | MIT (LICENSE file) |

The final list will be fixed in the README after implementation; anything unused will be removed.

## 7. Multilingual Plan (for Checkpoint #02)

- One dictionary per language with identical keys (`nav.*`, `home.*`, `edu.*`, `subjects.s1.*`, `form.error.*`, `meta.*`).
- A check script compares the keys of the three files → test "no untranslated keys".
- Glossary for consistent terminology:

| EN | RU | KZ |
|----|----|----|
| Home | Главная | Басты бет |
| Education | Образование | Білім |
| Subjects | Дисциплины | Пәндер |
| Activities | Активности | Белсенділік |
| Projects | Проекты | Жобалар |
| Plans | Планы | Жоспарлар |
| Contact | Контакты | Байланыс |
| Head of dormitory building | Староста корпуса | Корпус старостасы |
| Dormitory student council | Студсовет общежития | Жатақхананың студенттік кеңесі |
| Information Systems | Информационные системы | Ақпараттық жүйелер |
