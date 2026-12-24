# Learnova · AI Learning Management System

A local full-stack learning platform built with React, Express and Node.js. Use MongoDB through Mongoose or start immediately with SQLite.

## Run locally

Install Node.js 24. Extract the project, open a terminal in the folder containing package.json and run:

```sh
npm ci
npm start
```

Open [localhost:8000](http://localhost:8000). The server binds to the local machine. The start command builds the frontend with esbuild. Restart after editing the source.

## Try it

1. Select **Start learning**, create a student account and leave the instructor code blank. Use a sample email and a unique password. Email ownership is not verified.
2. Work through binary search. Choose **Sorted order** and continue. **My courses** shows your progress after you return.
3. Ask **AI tutor** “What is BFS?” to see a lesson and its source.
4. To publish courses, copy .env.example to .env, set INSTRUCTOR_CODE to a long random value and restart. Sign out and register a separate account with that code. Open **Create course**, add lessons and their quizzes and publish. All learners on this server can access published courses. Each course supports up to 12 lessons within a 64 KB request.

The catalog includes 108 lessons (12 per course) with checkpoints across data structures, machine learning, REST APIs, C++, Python, SQL, operating systems, networking and cloud computing. Open Notes to search topics, print matching notes or take any of nine 24-question practice quizzes in four groups of six. These 216 extra questions include explanations. Practice attempts are temporary and independent of saved lesson passes.

## Optional configuration

- **MongoDB** — Set MONGODB_URI in .env to your running database. SQLite is the default. Switching stores does not migrate data. Accounts, sessions, courses, enrollments and passes use separate key prefixes in the atlas collection or SQLite docs table.
- **Generated explanations** — Install and run Ollama locally with a downloaded text model. Set OLLAMA_MODEL to its exact installed name and restart Learnova. The server sends the question and retrieved lesson to the local model on port 11434. Check generated answers against the lesson. Without a model, the tutor uses lexical TF-IDF cosine ranking to return the closest lesson and worked example verbatim. It can miss synonyms. Conversation history lasts until logout or page reload.
- **Secrets** — Keep .env, database files and credentials out of Git. The project ignores them by default.

## Development

```sh
npm test
npm run build
```

The tests use in-memory SQLite and no model. They cover permissions, answer visibility, enrollment, quiz grading, repeated attempts, tutor retrieval, publishing, login and progress isolation.

| File       | Purpose                                                             |
| ---------- | ------------------------------------------------------------------- |
| app.jsx    | Dashboard, authentication, course player, editor and tutor          |
| application.js  | JSON API, cookie sessions, scrypt password hashing and quiz grading |
| db.js      | MongoDB and SQLite storage adapters                                 |
| tutor.js   | Lesson retrieval and optional Ollama generation                     |
| courses.js | Starter curriculum and private answer keys                          |
| public/    | HTML, CSS and original landscape illustration                       |

This is a local educational project. Before hosting for multiple users, configure HTTPS and secure cookies, add account recovery, email verification, session cleanup, persistent rate limits, backups and moderation for instructor content.

## Netlify

Connect the main branch with the repository root as the base directory. The netlify.toml file builds the app, publishes public and routes /api/* through the function in netlify/functions/api.mjs. Deploy through Git so Netlify bundles the function.

The hosted demo uses Netlify Blobs for persistent records unless MONGODB_URI is configured for the function. Existing local SQLite records stay local. Keep INSTRUCTOR_CODE in the Netlify environment if needed. Leave OLLAMA_MODEL unset on Netlify to use lesson search. Local Ollama is only reachable when running the app on the same machine. Use sample accounts for demos.

## Video lessons

Select **Watch video** in a lesson or on the public Notes page. Each of the 108 built-in lessons has a three-part MP4 with Hinglish AI narration by default, English on-screen text and a clickable transcript. The AI voice selector switches between Hinglish and English, preserving the current position and remembering the preference on this device. Playback starts on demand. Watching does not affect checkpoint progress. Instructor-created lessons do not automatically receive videos.

### Regenerating media offline

The MP4 files are prebuilt. Normal builds need no model, video encoder or Python installation. To regenerate the media from the repository root, install the separate studio dependencies with `npm install --prefix studio`. In a Python 3.12 virtual environment, install `piper-tts==1.3.0` and `onnxruntime==1.22.1`. Download the [Piper LJ Speech medium model and its adjacent .onnx.json config](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_US/ljspeech/medium) outside the repository. The narrator uses a model trained on the public domain LJ Speech dataset. The visuals use Inter and FFmpeg.

Edit studio/lessons.txt in course order. Each lesson uses three lines with a visual cue and narration separated by a vertical bar. Use a new temporary working directory. The renderer skips existing videos, so move any clips being replaced to a backup first.

```sh
python studio/speak.py /path/to/en_US-ljspeech-medium.onnx /tmp/learnova-audio 012345678
node studio/render.mjs /tmp/learnova-audio 012345678
node studio/index.mjs /tmp/learnova-audio
npm test
npm run build
```

### Hinglish dubbing

The production build reads the four-lesson audio tracks in studio/audio and uses FFmpeg to combine each section with the corresponding video without re-encoding. The MP4s in public/hinglish and the transcript file hinglish.json are generated by npm run build. No model runs in the student's browser.

The synthetic Hindi-English voice uses [Priyamvada](https://huggingface.co/rhasspy/piper-voices/tree/main/hi/hi_IN/priyamvada/medium) trained by PravalX. Its model card credits the AI4Bharat corpus and identifies the dataset license as [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). The scripts adapt the English examples to spoken Hinglish for this educational demo.

To regenerate all narrated tracks, use the Python environment above with NumPy and an FFmpeg executable on PATH. Download the Hindi model and matching config outside the repository. Use a fresh output directory to avoid reusing earlier speech. Each text file in studio/hi contains three utterances per lesson, in catalog order. Inspect timing ratios printed by the script before publishing changes.

```sh
python studio/dub.py /path/to/hi_IN-priyamvada-medium.onnx /tmp/new-narration 012345678
npm run build
npm test
```
