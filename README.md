# Atlas · AI Learning Management System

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
- **Generated explanations** — Install and run Ollama locally with a downloaded text model. Set OLLAMA_MODEL to its exact installed name and restart Atlas. The server sends the question and retrieved lesson to the local model on port 11434. Check generated answers against the lesson. Without a model, the tutor uses lexical TF-IDF cosine ranking to return the closest lesson and worked example verbatim. It can miss synonyms. Conversation history lasts until logout or page reload.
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
