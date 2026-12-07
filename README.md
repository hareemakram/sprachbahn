# Sprachbahn

A free, gamified web app for learning German from scratch to **CEFR A2**, inspired by Duolingo and Codédex.

## Features

- **Learning path:** 22 stations (12 for A1, 10 for A2). Each station has 5 lessons: new words, words & sentences, grammar, listen & speak, and a unit test you pass with 80%.
- **A1 and A2 final exams.** Learners who already know A1 can take the A1 exam to skip ahead to A2.
- **14 exercise types:**
  - word cards, multiple choice and listening
  - matching pairs and der/die/das
  - typing words and building sentences from tiles, in both directions
  - dictation and fill-the-gap (pick or type)
  - full verb tables and dialogues with true/false questions
  - speaking with pronunciation feedback for each word
- **Audio for every word and sentence,** using the browser's built-in German voice, with a slow-playback button.
- **Gamification:** XP, levels, a daily streak, a daily goal, hearts (or a relaxed mode without them) and 15 badges.
- **Practice:** spaced-repetition review, a "fix my mistakes" mode, and listening, speaking, verb, gender and grammar drills, plus a 60-second blitz.
- **Grammar guides** for every station, and a searchable list of all 397 words.
- **Look:** a pastel, kawaii design with a lavender bunny mascot who reacts to your answers and celebrates your wins.
- **Progress** is saved in the browser (localStorage). No account, no server, no API keys.

## Run it

The app is a static site: `index.html` plus the mascot and icon images in `assets/`. Open `index.html` in a browser, or deploy the folder to any static host. Netlify works out of the box; see `netlify.toml`.

Speaking exercises use the Web Speech API and work best in Chrome or Edge. Audio quality depends on the German voices installed on the device.

## Edit it

The source lives in `src/`:

| File | What it holds |
| --- | --- |
| `content_a1.js`, `content_a2.js` | Course content: vocabulary, sentences, grammar guides, gap-fill questions, dialogues |
| `core.js` | Data setup, saved state, XP and streaks, spaced repetition, audio and speech helpers |
| `ui.js` | Learn, Practice, Words, Grammar and Profile screens |
| `exercises.js`, `lesson.js` | Exercise types and the lesson engine |
| `app*.css`, `template.html` | Styles and page shell |
| `../assets/*.webp` | The bunny mascot poses, props and badges |

After editing, rebuild `index.html`:

```bash
python3 src/build.py
```
