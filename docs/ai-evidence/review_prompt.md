# Agentic review: exact prompt (05.12.2026, Claude Code sub-agent, Claude Opus 5.5)

```
You are a code reviewer for a student's static personal website (Software Engineering TSIS #01, KBTU). Review the code in /home/user/site (read-only: do NOT modify any files) against its requirements, security, accessibility and maintainability.

Context (read these first):
- Requirements and acceptance criteria: /home/user/site/docs/T1_requirements_backlog.md (FR-01..FR-12, NFR-01..NFR-09, AC-01..AC-12)
- Privacy rules: /home/user/site/docs/T2_content_privacy_ethics.md
- Architecture: /home/user/site/docs/T3_design_uml.md
- Agent conventions: /home/user/site/AGENTS.md
Repository map: 8 HTML pages in root (index, education, subjects, activities, projects, plans, contact, 404), css/styles.css, js/i18n.js, js/nav.js, js/contact-form.js, js/animations.js, lang/{kk,ru,en}.json, .htaccess, tests/check_static.py, tests/e2e_test.py.
Constraints: static hosting on InfinityFree free plan (Apache, no PHP mail), no frameworks, no third-party scripts, no back end. A local server may already be running at http://localhost:8000/ (you may use curl against it).

Deliver a numbered list of 8–12 concrete findings. For each: ID (R-01...), severity (high/medium/low), category (requirements / security / accessibility / maintainability / i18n / performance), file:line, the problem, and a concrete suggested fix. Include any Kazakh/Russian/English translation issues you notice (wrong or unnatural phrasing, inconsistent terms). Be specific and verify each claim by reading the code; do not invent issues. End with a 2-sentence overall assessment.
```
