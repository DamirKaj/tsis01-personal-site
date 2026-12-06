# T1. Requirements Baseline and Agile Plan

**Project:** Personal portfolio website of a KBTU student (TSIS #01, Software Engineering)
**Author:** Damir Kaiyrzhanov · **Version:** 1.0 · **Date:** 05.12.2026
**Status:** baseline used for implementation

---

## 1. Vision

A small multilingual (Kazakh / Russian / English) static website that briefly and truthfully presents me as a 3rd-year KBTU student of the "6B06101 Information Systems" programme: education, completed subjects, projects, extracurricular work (head of dormitory building 1, dormitory student council) and future plans. The site is hosted for free on InfinityFree (HTTPS subdomain) and is backed by engineering evidence (requirements → design → code → tests → review → deployment).

## 2. Target Audience and User Goals

| ID | Audience | Goal | How the site helps |
|----|----------|------|--------------------|
| A-01 | Course teacher and teaching assistants | Check content, quality and compliance with the assignment | Complete content in 3 languages, clear navigation, working HTTPS URL |
| A-02 | Recruiter / employer (internship) | Understand skills, projects and contact options in 1–2 minutes | "Projects" section with GitHub links, "Contact" section |
| A-03 | KBTU students and dormitory residents | Find out who the building head is and how to contact them | "Activities" section, safe contact method |
| A-04 | Kazakh-, Russian- or English-speaking visitor | Read in their own language | KZ/RU/EN switcher on every page |
| A-05 | Mobile visitor or visitor using a screen reader / keyboard | Use the site comfortably | Responsive layout, semantic HTML, alt text, visible focus |

## 3. Scope

**In scope:**
- Home page with a short introduction and a clearly visible language selector.
- Education: KBTU, major, year of study; previous school (Secondary School No. 64, Aralsk).
- Completed and current subjects by semester (1–5) with short descriptions.
- Hobbies, achievements, extracurricular activities.
- Projects (Pharmacy_IS, Qazaqsha) linked to github.com/DamirKaj when the repositories are public and safe.
- Future plans (career, study, languages).
- Contact information and a short privacy statement.
- Three languages: Kazakh, Russian, English; desktop and mobile.
- Deployment to InfinityFree (free subdomain, HTTPS).

**Exclusions:**
- Login/authentication and restricted areas (no private content is published, and a cosmetic login earns no credit).
- Server-side database, CMS, admin panel.
- Grades (GPA, transcript), phone number, home address, IIN, student ID, scanned documents.
- Health-related personal information.
- Photos or data of other people without their consent.
- Purchasing hosting, a domain or paid subscriptions.
- Blog, comments, visitor-tracking analytics.

## 4. Constraints

| ID | Constraint |
|----|------------|
| C-01 | Hosting on InfinityFree with a free subdomain only; nothing is purchased. |
| C-02 | Submission deadline: 06.12.2026 23:59:59. |
| C-03 | Individual work; the website must be original. |
| C-04 | Only truthful information; only details I am comfortable publishing. |
| C-05 | An AI assistant is used (vibe coding); prompts and responses are preserved (≥ 6 exchanges). |
| C-06 | InfinityFree free plan: no PHP `mail()`, resource limits → the site is static (HTML/CSS/JS). |
| C-07 | Source code in a public GitHub repository with README.md and AGENTS.md. |

## 5. Risks

| ID | Risk | Likelihood | Impact | Mitigation |
|----|------|------------|--------|------------|
| R-01 | Missing the deadline (~1.5 days left) | High | High | Minimal MVP in iteration 1; static site without back end; content prepared up front |
| R-02 | Incorrect or unnatural Kazakh translation | Medium | High | I review the translation myself and ask a native speaker to check it |
| R-03 | Publishing too much personal data | Medium | High | Public/private/omitted classification (T2), review before deployment |
| R-04 | AI invents achievements or facts | Medium | High | Every claim checked against the T2 inventory; fabricated text removed |
| R-05 | InfinityFree issues (SSL not issued immediately, encoding, blocking) | Medium | Medium | Create the account early; verify HTTPS and UTF-8 on the live site |
| R-06 | Copyright infringement (icons, fonts, photos) | Low | Medium | Only own material or openly licensed resources, licences listed |
| R-07 | Account compromise (GitHub, hosting) | Low | High | 2FA, no passwords in the repository or report |

## 6. Functional Requirements (FR)

| ID | Requirement | Priority (MoSCoW) |
|----|-------------|-------------------|
| FR-01 | The home page shows my name, a short introduction (2–3 sentences) and the KZ/RU/EN language selector. | Must |
| FR-02 | The language selector is available on every page; after switching, the visitor stays on the same page. | Must |
| FR-03 | The chosen language is remembered (localStorage) and restored on the next visit; default is the browser language, otherwise RU. | Should |
| FR-04 | The Education page shows KBTU, the major (6B06101 Information Systems), current year/semester and the previous school (Secondary School No. 64, Aralsk). | Must |
| FR-05 | The Subjects page lists completed and current subjects grouped by semesters 1–5, each with a short description (no grades). | Must |
| FR-06 | The Activities page describes my role as head of dormitory building 1 (since January 2026), dormitory student council membership and hobbies (video games, cooking healthy recipes). | Must |
| FR-07 | The Projects page shows project cards (name, description, my role) and a link to my GitHub profile; private repositories are marked as private instead of linked. | Must |
| FR-08 | The Plans page describes career, study and language goals. | Must |
| FR-09 | The Contact page provides a safe contact method (contact email, Telegram, GitHub) and a short privacy statement. | Must |
| FR-10 | A contact form (name, email, message) validates input on the client side, shows clear error messages in the current language and opens the visitor's mail client (mailto); no data is stored. | Should |
| FR-11 | The main navigation menu links to all pages, highlights the current page and collapses into a "hamburger" button on mobile. | Must |
| FR-12 | A 404 page in three languages with a link back to the home page. | Could |

## 7. Non-Functional Requirements (NFR)

| ID | Category | Requirement (measurable) |
|----|----------|--------------------------|
| NFR-01 | Responsiveness | No horizontal scrolling and readable text at widths of 360, 768 and 1366 px. |
| NFR-02 | Usability | Any page is reachable within 2 clicks from the home page; switching language takes 1 click. |
| NFR-03 | Accessibility | Semantic HTML (header/nav/main/footer), correct `lang` on `<html>`, alt text on all images, visible focus, contrast ≥ 4.5:1; Lighthouse Accessibility ≥ 90. |
| NFR-04 | Privacy | No "private/omitted" data (T2) on the site; no trackers or third-party analytics. |
| NFR-05 | Security | The site is served over HTTPS; no secrets/passwords in the repository; form input is validated and never inserted as HTML (`textContent`, not `innerHTML`). |
| NFR-06 | Performance | Page weight ≤ 1 MB; Lighthouse mobile Performance ≥ 85; compressed images (WebP/JPEG). |
| NFR-07 | Maintainability | Text separated from markup (one JSON file per language); one CSS file with variables; README and AGENTS.md describe structure and commands. |
| NFR-08 | Localisation | UTF-8 on all pages; Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) render correctly on the deployed site; 100 % of keys translated into all 3 languages. |
| NFR-09 | Compatibility | Works in current Chrome, Firefox, Edge and Safari (iOS). |

## 8. User Stories and Acceptance Criteria

**US-01 — Switch language.** As a Kazakh-speaking visitor, I want to switch the site to Kazakh so that I can read it in my native language. *(FR-02, FR-03, NFR-08)*
- **AC-01:** *Given* I am on any page in Russian, *When* I click "KZ", *Then* all text, menu items, buttons and the `<title>` are shown in Kazakh and `<html lang="kk">` is set.
- **AC-02:** *Given* I selected "EN" and closed the tab, *When* I open the site again, *Then* it opens in English.

**US-02 — View education.** As the teacher, I want to see the university, major and school quickly so that I can check the required content. *(FR-04, FR-11)*
- **AC-03:** *Given* I am on the home page, *When* I click "Education" in the menu, *Then* I see KBTU, "6B06101 Information Systems", 3rd year and Secondary School No. 64, Aralsk.

**US-03 — View subjects.** As a recruiter, I want to see which subjects were completed so that I can judge the knowledge base. *(FR-05)*
- **AC-04:** *Given* I open the Subjects page, *When* I look through the list, *Then* subjects are grouped by semesters 1–5, each has a short description, and no grades are shown.

**US-04 — Open projects.** As a recruiter, I want to see my projects and open my GitHub profile so that I can judge my work. *(FR-07)*
- **AC-05:** *Given* I am on the Projects page, *When* I click "My GitHub profile", *Then* my public GitHub profile opens in a new tab (`rel="noopener"`) and no link on the page returns 404. *(Changed on 06.12: the team repositories are private, so the cards say so instead of linking to a 404 page.)*

**US-05 — Get in touch.** As a dormitory resident, I want to message the building head without knowing their phone number so that I can resolve a dormitory issue. *(FR-09, FR-10, NFR-04, NFR-05)*
- **AC-06:** *Given* I am on the Contact page, *When* I submit the form with an empty field or an invalid email, *Then* I see an error message in the current language next to the field and the form is not sent.
- **AC-07:** *Given* all fields are valid, *When* I click "Send", *Then* my mail client opens with the subject and body filled in.
- **AC-08:** *Given* I am on the Contact page, *When* I read it, *Then* I see the privacy statement and no phone number or address.

**US-06 — Mobile view.** As a smartphone visitor, I want to read the site comfortably so that I do not need to zoom. *(FR-11, NFR-01)*
- **AC-09:** *Given* a 360 px wide screen, *When* I open any page, *Then* there is no horizontal scrolling and the menu opens with a hamburger button.

**US-07 — Accessibility.** As a keyboard / screen-reader user, I want to navigate without a mouse so that I get the same information. *(NFR-03)*
- **AC-10:** *Given* I am on the home page, *When* I press Tab repeatedly, *Then* every link, language button and form field receives visible focus in a logical order.
- **AC-11:** *Given* a page contains images, *When* I inspect them, *Then* each has meaningful `alt` text in the current language (or `alt=""` if decorative).

**US-08 — Activities and plans.** As a visitor, I want to learn about extracurricular work and plans so that I understand who I am beyond studies. *(FR-06, FR-08)*
- **AC-12:** *Given* I open Activities, *When* I read the page, *Then* I see the building-head role, the student council and hobbies; *And* the Plans page shows internship/job, staying on the council in 4th year and English to B2.

## 9. Prioritised Backlog and Iterations

Estimates in story points (SP): 1 ≈ 30 min, 2 ≈ 1 h, 3 ≈ 2 h.

| # | Backlog item | Traces to | Priority | SP | Iteration |
|---|--------------|-----------|----------|----|-----------|
| 1 | Requirements, content inventory, privacy (T1, T2) | — | Must | 3 | 1 |
| 2 | Sitemap, wireframes, UML, architecture (T3) | — | Must | 3 | 1 |
| 3 | Skeleton: HTML template, CSS, menu, responsive layout | FR-11, NFR-01 | Must | 3 | 1 |
| 4 | i18n: KZ/RU/EN JSON + switcher + localStorage | FR-02, FR-03, NFR-08 | Must | 3 | 1 |
| 5 | Content: Home, Education, Subjects | FR-01, FR-04, FR-05 | Must | 3 | 1 |
| 6 | Content: Activities, Projects, Plans | FR-06–FR-08 | Must | 2 | 1 |
| 7 | Contact + privacy statement | FR-09 | Must | 1 | 1 |
| 8 | First deployment to InfinityFree (HTTPS) | C-01 | Must | 2 | 1 |
| 9 | Contact form with validation (mailto) | FR-10 | Should | 2 | 2 |
| 10 | Accessibility: focus, alt, contrast, Lighthouse | NFR-03, NFR-06 | Must | 2 | 2 |
| 11 | Testing (≥ 12 tests), traceability, test with another person (T6) | all ACs | Must | 3 | 2 |
| 12 | Agentic code review and fixes (T7) | NFR-05, NFR-07 | Must | 2 | 2 |
| 13 | Scroll-reveal animations | — | Could | 1 | 2 |
| 14 | 404 page | FR-12 | Could | 1 | 2 |
| 15 | Final deployment, release tag, screenshots, reflection (T8) | — | Must | 3 | 2 |

**Iteration 1 (05.12):** documentation T1–T3 + working 3-language prototype, first deployment → Checkpoints #01–#03.
**Iteration 2 (06.12):** form, accessibility, testing, agentic review, final release → Checkpoints #04–#05.

## 10. Changes After Supervision Checkpoints

| Checkpoint | Date | Teacher feedback | What changed |
|------------|------|------------------|--------------|
| #01 Requirements | | *(fill in after review)* | |
| #02 Design | | | |
| #03 Prototype | | | |
| #04 Quality | | | |
| #05 Launch | 06.12.2026 | — | New visual theme (DD-06); GitHub links to private team repositories replaced; Pharmacy_IS links to its public team repository |
