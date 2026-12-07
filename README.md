# Sprachbahn

A free, gamified web app for learning German from scratch to **CEFR A2**, inspired by Duolingo and Codédex.

## Features

- **Complete A1 and A2 path:** 28 stations (15 for A1, 13 for A2), each with 6 lessons: new words, words & sentences, grammar, listen & speak, read & write, and a unit test you pass with 80%.
- **About 1,270 words** (roughly 640 at A1 and 630 at A2), 280 example sentences, about 300 grammar gap-fills and 28 dialogues, all with audio.
- **28 reading texts** (ads, emails, notices, timetables, forum posts) with comprehension questions.
- **28 writing tasks** (messages, emails, forms) checked automatically for the required points and length, each with a model answer.
- **28 grammar guides**, covering:
  - A1 grammar: sein/haben, verb endings, word order, articles, accusative, plurals, nicht/kein, pronouns, modal verbs, separable verbs, all three imperatives, dates and ordinals, time prepositions, Perfekt
  - A2 grammar: Perfekt in depth, Präteritum, dative, two-way prepositions, subordinate clauses, zu + infinitive, um … zu/damit, adjective endings, comparison, reflexive verbs and verbs with prepositions, man, possession and genitive basics, relative clauses, werden, Konjunktiv II and indirect questions
- **A1 and A2 final exams** (30 questions each, including reading). You can take the A1 exam early to skip ahead.
- **16 exercise types**, including dictation, sentence building, full verb tables, speaking with pronunciation feedback for each word, reading and writing.
- **Practice modes:** smart review (spaced repetition), word trainer, fix my mistakes, listening, speaking, verbs, der/die/das, grammar, reading, writing and a 60-second blitz.
- **Gamification:** XP, levels, streaks, a daily goal, hearts (or relaxed mode) and 18 badges.
- **Look:** a pastel, kawaii design with a lavender bunny mascot who reacts to your answers and celebrates your wins.
- **Progress** is saved in the browser (localStorage). No account, no server, no API keys.

## Run it

The app is a static site: `index.html` plus the mascot and icon images in `assets/`. Open `index.html` in a browser, or deploy the folder to any static host. Netlify works out of the box; see `netlify.toml`.

Speaking exercises use the Web Speech API and work best in Chrome or Edge. Audio quality depends on the German voices installed on the device.

## Edit it

The source lives in `src/`:

| File | What it holds |
| --- | --- |
| `content_a1.js`, `content_a2.js`, `content_new.js` | Stations: vocabulary, sentences, grammar guides, gap-fill questions, dialogues |
| `content_more.js` | Extra vocabulary, grammar sections, reading texts and writing tasks for each station |
| `core.js` | Station order (`ORDER`), data setup, saved state, XP and streaks, spaced repetition, audio and speech helpers |
| `ui.js` | Learn, Practice, Words, Grammar and Profile screens |
| `exercises.js`, `lesson.js` | Exercise types and the lesson engine |
| `app*.css`, `template.html` | Styles and page shell |
| `../assets/*.webp` | The bunny mascot poses, props and badges |

After editing, rebuild `index.html`:

```bash
python3 src/build.py
```
