# KLANG 2.0 – Futuristic Gamified German Learning Platform

> **"Learn Together. Grow Together. Build Your Future."**
>
> **Created with care by Nafihkhan & Fidha ❤️**

KLANG 2.0 expands the German Nursing Ausbildung Academy into a complete, zero-build-step gamified German learning ecosystem compatible with **GitHub Pages** and local browsing.

## What's New in KLANG 2.0

- **KLANG Daily (`#/daily`)** – 12 curated German learning articles covering all 12 requested categories across **A1–C2** (2 per CEFR level), with honest editorial attribution (no fabricated news/dates), optional CORS-safe live news endpoint integration, save article, reading & listening comprehension quizzes, and automatic sentence-by-sentence audio (`0.75x`, `1x`, `1.25x`, `1.5x`).
- **Interactive Click-Any-Word Vocabulary Popup** – Tap or click any German word inside KLANG Daily articles or Reading Practice texts to open a floating glass popover (bottom sheet on mobile) with meaning, CEFR, part of speech, synonyms/antonyms, examples, pronunciation audio, Save to Notebook, and DWDS/Wiktionary links.
- **KLANG Lexikon (`#/lexikon`)** – Smart German dictionary combining structured multi-POS entries (nouns, verbs, adjectives, adverbs, prepositions, conjunctions, pronouns) and the 330 Pflege vocabulary entries with autocomplete, umlaut normalization (`ae`/`oe`/`ue`/`ss`), and Levenshtein typo tolerance.
- **Personal Vocabulary Notebook (`#/notebook`)** – Save words from anywhere, organize by CEFR/topic, add custom words, study with flashcards, quizzes, and **SM-2 spaced repetition**.
- **KLANG XP & Competitive Ranks (`#/xp`)** – 7 ranks (**Bronze → Silver → Gold → Platinum → Diamond → Master → Conqueror**), rank-up celebration overlay, idempotent **anti-farming XP claims**, daily/weekly/monthly tasks across Reading, Listening, Speaking & Writing, learning history, and an honest local rank comparison board.
- **Student Profile (`#/profile`)** – Custom display name, avatar color, CEFR level, daily goal, saved articles, stats, and subscription status preview.
- **Admin Dashboard for Nafihkhan & Fidha (`#/admin`)** – Local CMS preview to publish/edit/delete articles, review/add Lexikon entries, create custom daily challenges, edit live XP rules & rank thresholds, toggle Plus preview flags, configure a public live news endpoint, and export JSON backups. (See [docs/BACKEND_ARCHITECTURE.md](docs/BACKEND_ARCHITECTURE.md) for server-side auth & DB deployment.)
- **Mobile Bottom Navigation** – Thumb-friendly mobile tab bar (`Home`, `Daily`, `Lexikon`, `XP`, `Menü`).

All original KLANG Nursing & Interview modules (**200 Employer Qs, 100 Pflegeschule Qs, 15 Pflegewissen topics, 330 Medical Vocabulary terms, 198 German Sentences, Grammar & 48 Verbverbindungen, Speaking/Listening/Reading/Writing, Shadowing Studio, 30-Day Plan & Weekly Tests, Germany Preparation, and About Us**) are 100% preserved.

1. **Dashboard** – Personalized learning hub with XP/level progression, active streak, progress rings, daily 15-minute mission, random question drill, and interactive mascot companion.
2. **Employer Interview (`Arbeitgeber-Vorstellungsgespräch`)** – ~200 distinct interview questions across 15 categories. Each question includes genuinely distinct **B1**, **B2**, and **B2+** model answers, matching English translations, 2 alternative variations, key vocabulary, coaching tips, personal note storage, audio TTS, and one-click Shadowing Studio launch.
3. **Pflegeschule Interview** – ~100 school admissions interview questions across 7 categories with B1/B2/B2+ answers, alternatives, vocabulary, audio, and progress tracking.
4. **Pflegewissen** – 15 essential pre-Ausbildung nursing modules (including vital signs, hygiene, infection prevention, patient safety, documentation, dementia, and emergency/first aid basics) with reference cards, everyday phrases, and comprehension quizzes.
5. **Medical Vocabulary** – ~330 categorized medical and nursing terms across 11 categories with color-coded German articles (`der` / `die` / `das`), plural forms, English meanings, example sentences, related verbs, **3D flip flashcards**, table view, and quiz mode.
6. **German Sentences** – ~198 everyday, B2 interview, and clinical nursing sentences across 9 categories with stressed-syllable pronunciation guides, context, alternatives, and grammar tags (`Verbverbindung`, `Trennbares Verb`, `Reflexives Verb`, `Präpositionale Wendung`).
7. **Speaking Practice** – Random question trainer with prep/speaking timer (30–120s), microphone recording & playback (`MediaRecorder`), full mock interview simulations with self-rating history, multi-turn roleplays, daily speaking prompts, and pronunciation drills.
8. **Listening Practice** – 10 multi-speaker German dialogues with distinct TTS voices/pitches, adjustable playback speed, synced line highlighting, toggleable transcript & English translation, vocabulary pills, and B2 comprehension quizzes.
9. **Reading Practice** – 8 authentic reading texts (articles, hospital vs. nursing home info, sample `Ausbildungsvertrag` clauses, job ad, school info, emails) with glossary toggle, audio read-aloud, and B2 comprehension questions.
10. **Writing Practice** – 8 practical writing tasks (application email, motivation letter, sick-leave notice, formal emails, documentation) with live autosaved editor, phrase-insertion chips, automated regex checks, B1/B2+ model solutions, and common error comparisons.
11. **Grammar & Verbverbindungen** – 10 grammar topics taught via real nursing interview examples with interactive exercises, plus a searchable/filterable table of 48 Verbverbindungen.
12. **Shadowing Studio** – Dedicated sentence-by-sentence audio shadowing lab with speed control, repeat count, adjustable repeat pauses, visual "HÖREN → NACHSPRECHEN" pacing cue, custom text input, German voice picker, and side-by-side voice recording.
13. **Daily Challenges & Gamification** – Daily 15-minute rotating mission, 7-day speaking challenge, 30-day interview preparation roadmap, 4 weekly preparation tests, customizable daily vocabulary goal, XP ranks, and 14 achievements.
14. **Germany Preparation** – Structured overview of the 3-year generalist Ausbildung, workplace culture, communication, documents, rights, and an 18-item interactive preparation checklist. Scope badges clearly distinguish general nationwide rules (`Allgemein (bundesweit)`) from state-, school-, and employer-specific requirements.

## Additional Highlights

- **Futuristic Glassmorphism UI** with dark navy/blue/violet/cyan theme and accessible **Light / Dark mode**.
- **Global Search (`Ctrl+K` / `⌘+K`)** across questions, vocabulary, sentences, Pflegewissen, and grammar.
- **Offline Progress Persistence** via `localStorage` with **JSON Export / Import backup**.
- **Responsive Design** for phones, tablets, and desktops.
- **Accessible**: keyboard navigation, focus states, skip link, semantic landmarks, and `prefers-reduced-motion` support.
- **Audio Note**: Text-to-Speech uses the browser's built-in **Web Speech API** (`de-DE` voices installed on your OS/browser). Voice recording uses **`MediaRecorder`**, which requires `https://` (such as GitHub Pages) or `http://localhost`.

## Run Locally

No build tools or `npm install` are required.

- Simply open `index.html` in a modern browser (Chrome, Edge, Firefox, or Safari).
- For microphone recording support locally, serve the folder over `http://localhost` (e.g., VS Code Live Server or `python -m http.server 8000`).

## About Us & Ownership

**KLANG – German Nursing Ausbildung Academy** is created and developed by **Nafihkhan & Fidha**.
Visit the in-app **About Us** section (`#/about`) to learn more about the vision behind KLANG.

## Deploy to GitHub Pages

1. Push all files in this folder to a GitHub repository (e.g., `klang-nursing-academy`).
2. In your repository on GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select branch **`main`** (or `master`) and folder **`/ (root)`**, then click **Save**.
5. The included `.nojekyll` and `404.html` files work with hash routing (`#/dashboard`) automatically — no Jekyll build or base-path rewriting needed.

## Disclaimer

KLANG provides educational German and interview-preparation material. Clinical examples and normal-value ranges are general orientation information and do not replace medical instruction, facility standards, or physician orders. Legal, visa, credential recognition, pay-scale (`Ausbildungsvergütung`), and contract conditions depend on the federal state, embassy, nursing school, and employer and should always be verified with official sources.
