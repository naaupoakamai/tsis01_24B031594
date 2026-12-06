# Project memory

## Product intent & audience

- Static, backend-free personal portfolio site for a software engineering student (Abilda Azamat), deployable to InfinityFree `htdocs` over HTTPS.
- Fully trilingual: Kazakh (`kk`), Russian (`ru`), English (`en`) with per-view switching, persisted via `localStorage`, no loss of navigation context.
- Single-page layout with eight `data-section` blocks: `intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`.
- Content must be truthful and public-safe: no fabricated grades/projects, no phone, no home address; email-only contact (naaupoakamai@gmail.com given).
- Target audience: recruiters, peers, admissions — recruiters/students evaluating a KBTU Information Systems student.

## Brand personality & voice

- Calm, restrained, professional; concise storytelling in first person; no hype or fabricated claims.
- Voice adapts to locale with equivalent tone across kk/ru/en, not literal translation.

## Visual design & UX direction

- Palette: green-on-cream; card-based sections with subtle hover lifts.
- Typography/layout: clear hierarchy, scannable sections, generous spacing.
- Mobile-first responsiveness: zero horizontal overflow at 375px; hamburger menu (`data-testid="menu"`).
- Interactions: subtle CSS transitions only; disabled under `prefers-reduced-motion`.
- Accessibility: UTF-8 (`<meta charset="utf-8">`), viewport meta, meaningful `<title>`, translated `alt` text on all imagery, dynamic `<html lang>` updates.
- Forbidden patterns: insecure `http://` assets, lorem ipsum, fake login forms, hardcoded secrets, cosmetic API keys.

## Decisions, constraints & rationale

- Built as plain HTML/CSS/vanilla JS (no framework, no backend) inside a Vite scaffold; output built to `dist/` for upload to `htdocs`.
- Single-page architecture chosen over multi-page for simpler i18n context preservation.
- Translations live in a dedicated module (`translations`) with a central `applyLanguage` function updating title, `<html lang>`, and all visible text.
- Required test attributes implemented exactly: `data-testid="lang-kk"`, `lang-ru`, `lang-en` on switcher buttons.
- Privacy section documents: no data collection, no cookies, third-party link behavior.
- Legacy scaffold files removed; favicon added.

## Open questions & assumptions

- Profile data (previous high school name, exact subjects, hobbies, achievements, projects) are realistic placeholders from the prompt — awaiting user confirmation of true details before finalizing.
- Unclear whether user wants GitHub/LinkedIn links added to contact section once provided.
- Build output (`dist/`) vs `src/` upload path should be confirmed against user's actual InfinityFree workflow.