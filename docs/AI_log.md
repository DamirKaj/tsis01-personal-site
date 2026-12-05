# AI Exchange Log (source for 03_AI_Evidence.pdf)

Tool: Claude (Claude Code in a claude.ai project), model: Claude Opus 5.5. Exact prompts and full responses are copied from the project thread into 03_AI_Evidence.pdf (≥ 6 meaningful exchanges: planning, implementation, testing, debugging, refactoring, review).

| # | Date | Stage | Prompt summary | Output used | Problems found / changes made | Verification |
|---|------|-------|----------------|-------------|-------------------------------|--------------|
| 1 | 05.12.2026 | Planning (T1/T2) | Gave the AI the TSIS #01 brief and my facts (education, curriculum subjects, activities, goals); asked for requirements, user stories and data classification | Drafts of T1 and T2 | AI suggested not publishing weight loss (health data) and marked unknowns as "[to confirm]" instead of inventing facts; I answered the open questions (hobbies, contacts, elective, start date as building head) | Checked against the assignment PDF and my own data |
| 2 | 05.12.2026 | Design (T3) | Asked the AI to produce, from T1/T2, a sitemap, desktop/mobile wireframes, Mermaid diagrams (sequence, component, use case), architecture and design decisions | T3_design_uml.md, docs/diagrams/*.mmd | To verify: `fetch` of JSON on InfinityFree, accuracy of the Kazakh glossary | Render diagrams in mermaid.live; cross-check with FR/NFR |
| 3 | 05.12.2026 | Planning | Asked for all documents in English because the report is submitted in English | English T1–T3 (Russian copies kept in docs/ru/) | Third-person pronouns replaced with neutral wording | Read through for consistency with the Russian draft |
