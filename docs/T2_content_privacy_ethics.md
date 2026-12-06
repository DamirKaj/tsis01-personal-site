# T2. Content, Privacy and Ethics

**Version:** 1.0 · **Date:** 05.12.2026

---

## 1. Classification of Personal Details

**Public** — published on the site. **Private** — known to me/the teacher but not published. **Omitted** — not published and not used at all.

| # | Personal detail | Class | Reason |
|---|-----------------|-------|--------|
| P-01 | Full name | Public | Needed for a personal site; shown in Latin script |
| P-02 | University (KBTU), programme "6B06101 Information Systems", 3rd year | Public | Required content |
| P-03 | School: Secondary School No. 64, Aralsk | Public | Required content; name and town only, no graduation year or class |
| P-04 | Completed and current subjects (semesters 1–5) | Public | Required content; without grades |
| P-05 | Grades, GPA, transcript | Omitted | Explicitly forbidden by the assignment |
| P-06 | Head of dormitory building 1 (since 01.01.2026), dormitory student council member | Public | Achievement; without room number or dormitory address |
| P-07 | Room number, dormitory address, home address | Omitted | Physical safety risk; forbidden by the assignment |
| P-08 | Phone number | Omitted | Forbidden by the assignment; spam/fraud risk |
| P-09 | Contact email remirearmost@gmail.com | Public | Chosen by me as the contact address; my other mailboxes stay private |
| P-10 | Telegram @xRemi1 | Public | Chosen by me as a contact; the phone number is hidden in Telegram privacy settings ("Nobody") |
| P-11 | GitHub profile github.com/DamirKaj and pet projects | Public | My own account; evidence of skills, linked only if repositories are public and contain no secrets |
| P-12 | Hobbies: video games (PC and mobile), cooking healthy recipes in the dormitory | Public | Required content; game titles mentioned only as text, no logos or screenshots (trademarks) |
| P-13 | Weight loss / fitness progress | Omitted | Health data; my decision on 05.12.2026 is not to publish it |
| P-14 | My photograph | Public (added at the end) | Initials are shown until then; only my own photo, no other people, EXIF location data removed |
| P-15 | IIN, student ID number, date of birth, passport | Omitted | Identifiers usable for identity theft |
| P-16 | Scans of diplomas, certificates, ID cards | Omitted | Forbidden by the assignment; contain identifiers |
| P-17 | Data or photos of roommates, council members, other students | Omitted | No written consent from these people |
| P-18 | Career and study goals | Public | Required content (Plans) |
| P-19 | Passwords, tokens, hosting credentials | Omitted | Never appear in code or in the report |
| P-20 | Skills: Python, Java, Django, SQL, HTML, CSS, JavaScript, Git | Public | Confirmed by me on 05.12.2026 (after agentic review finding R-03) |

## 2. Content Inventory for Three Languages

Status: ✅ done · ✏️ draft · ⬜ not started. Source and owner are given for every text and media item.

| ID | Item | Page | Source | Owner | Licence | KZ | RU | EN |
|----|------|------|--------|-------|---------|----|----|----|
| C-01 | Name, short introduction | Home | Me | Me | Own | ✅ | ✅ | ✅ |
| C-02 | Navigation, buttons, labels, `<title>`, meta description | All | Me (+ AI translation draft, reviewed) | Me | Own | ✅ | ✅ | ✅ |
| C-03 | Education: KBTU, programme, year | Education | Me; KBTU curriculum | Me | Facts | ✅ | ✅ | ✅ |
| C-04 | School No. 64, Aralsk | Education | Me | Me | Facts | ✅ | ✅ | ✅ |
| C-05 | 28 subjects of semesters 1–5 + descriptions | Subjects | KBTU curriculum; descriptions written by me | Me | Own | ✅ | ✅ | ✅ |
| C-06 | Building head, student council | Activities | Me | Me | Own | ✅ | ✅ | ✅ |
| C-07 | Hobbies: video games, healthy cooking | Activities | Me | Me | Own | ✅ | ✅ | ✅ |
| C-08 | Project cards: Pharmacy_IS (team project, my part: multiple search), Qazaqsha (team project, translator). book_catalog_project dropped: I could not describe it accurately | Projects | github.com/DamirKaj | Me + teammates (not named) | Repository licences [check] | ✅ | ✅ | ✅ |
| C-09 | Plans: job/internship, student council, English B2 | Plans | Me | Me | Own | ✅ | ✅ | ✅ |
| C-10 | Contact details + privacy statement | Contact | Me | Me | Own | ✅ | ✅ | ✅ |
| C-11 | Form validation messages | Contact | Me | Me | Own | ✅ | ✅ | ✅ |
| C-12 | My photo (added at the end; initials until then) | Home | Me [photographer to confirm] | Me (photographer's consent) | Own | — | — | — |
| C-13 | Image alt texts | All | Me | Me | Own | ✅ | ✅ | ✅ |
| C-14 | Icons (GitHub, Telegram, email, menu) | All | Lucide / Simple Icons | Icon set authors | ISC / CC0 | — | — | — |
| C-15 | Font with Cyrillic and Kazakh glyphs (e.g. Noto Sans / Inter) | All | Google Fonts | Font authors | SIL OFL 1.1 | — | — | — |
| C-16 | KBTU logo | — | — | KBTU | Not used (no permission); text name only | — | — | — |
| C-17 | Favicon (initials) | All | Me | Me | Own | — | — | — |
| C-18 | Background images "overgrown campus": KBTU facade (`img/campus.webp`), assembly hall (`img/hall.webp`), classroom (`img/classroom.webp`) | Home hero, page headers | Generated by me with Google Gemini on 06.12.2026 | Me (AI-generated) | Own; no game characters or logos. The classroom image contained a portrait of a real person on the wall: it is fully blurred before publishing | — | — | — |
| C-19 | Oswald font (headings), self-hosted in `fonts/` | All | Google Fonts via @fontsource/oswald | Vernon Adams and contributors | SIL OFL 1.1 (`fonts/OFL.txt`) | — | — | — |

Rejected for copyright reasons: my Gemini mock-up that showed characters and the logo of the video game *The Last of Us* (third-party intellectual property). In the classroom image the portrait of a real person is blurred so that it cannot be recognised (privacy, E-06). There are no certificates or third-party photos. If any are added, each gets a row with source, owner and permission.

## 3. Privacy and Ethical Risk Assessment

| ID | Risk | Example | Measures |
|----|------|---------|----------|
| E-01 | **Oversharing** | Building number + room number + photo at the entrance makes a person easy to find; weight data | Classification P-01…P-19; dormitory without address or room; health data omitted; photos checked for EXIF location; final review before deployment |
| E-02 | **Copyright** | Third-party icons, fonts, photos from the internet, KBTU logo | Only own material and openly licensed resources (OFL, CC0, MIT/ISC); licence section in README; KBTU logo not used |
| E-03 | **False claims** | AI adds "hackathon winner", "senior-level skills", "fluent English" | Every claim checked against this inventory; English level stated honestly (goal: B2); skills shown through real projects |
| E-04 | **Bias in generated text** | Over-promotional "marketing" tone; generic text; distorted Kazakh (calques from Russian); stereotypes | Texts rewritten in my own words; Kazakh version reviewed by me and a native speaker; shared glossary for consistent terms |
| E-05 | **Account security** | Leaked InfinityFree/GitHub password, token committed to the repository | Unique passwords + password manager, 2FA on GitHub and email, `.gitignore`, repository scanned for secrets before publishing, no passwords in the report |
| E-06 | **Third-party data** | Naming roommates or council members, group photos | Other people are not named or shown without written consent |
| E-07 | **Spam and contact abuse** | Bots harvesting the email address | Email shown via the form/mailto; address can be obfuscated; the form stores nothing |
| E-08 | **Transparency of AI use** | Hiding that the site was built with AI | Tool and model named in README and report; prompt log (03_AI_Evidence) |

## 4. Safe Contact Method

- **Form:** name, email, message → validated in the browser → opens the visitor's mail client addressed to remirearmost@gmail.com. Nothing is received or stored by a server, so there is no database and no message leak.
- **Direct links:** email remirearmost@gmail.com, Telegram t.me/xRemi1 (phone number hidden), GitHub github.com/DamirKaj.
- **Not published:** phone number, home/dormitory address, personal social networks.

## 5. Privacy Statement (site text, EN)

> This website is a study project. It uses no cookies or third-party counters and does not collect or store your data. The contact form only opens your own email client; the message goes directly from your address. I publish only the information about myself that I am comfortable sharing and do not publish other people's data without their consent. The selected site language is stored only in your browser (localStorage).

(The KZ and RU versions will live in the translation files.)
