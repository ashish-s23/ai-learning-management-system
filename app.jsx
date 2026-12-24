import React, { useState as state, useEffect } from "react";
import LessonVideo from "./LessonVideo.jsx";
import { createRoot } from "react-dom/client";
import {
  NotebookText,
  Layers,
  LayoutGrid,
  BookOpen,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  LogOut,
  Plus,
  Search,
  X,
  Send,
  GraduationCap,
} from "lucide-react";
async function api(path, body) {
  const r = await fetch(
    "/api/" + path,
    body
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }
      : {},
  );
  const data = await r.json();
  if (!r.ok) throw Error(data.error);
  return data;
}
function Art({ i }) {
  return (
    <svg className={"art c" + (i % 3)} viewBox="0 0 340 136" aria-hidden="true">
      {Array.from({ length: 14 }, (_, j) =>
        i % 3 === 0 ? (
          <rect
            key={j}
            x={80 + 7 * j}
            y={17 + j * 2}
            width="85"
            height="85"
            rx="14"
            transform={"rotate(" + (j * 4 - 24) + " " + (122 + 7 * j) + " 68)"}
          />
        ) : i % 3 === 1 ? (
          <ellipse
            key={j}
            cx="170"
            cy="68"
            rx="93"
            ry="32"
            transform={"rotate(" + j * 12 + " 170 68)"}
          />
        ) : (
          <path
            key={j}
            d={
              "M50 " +
              (120 - j * 6) +
              " Q110 " +
              (-40 + j * 7) +
              " 170 " +
              (70 + j * 4) +
              " T290 " +
              (10 + j * 6)
            }
          />
        ),
      )}
    </svg>
  );
}
function Notes({ courses, practice }) {
  const [query, find] = state("");
  const [subject, choose] = state("");
  const matches = courses
    .filter((c) => !subject || subject === c.id)
    .map((c) => ({
      ...c,
      lessons: c.lessons.filter((l) =>
        [c.title, c.category, l.title, l.text, l.note, l.example]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
      ),
    }))
    .filter((c) => c.lessons.length);
  return (
    <section className="notes">
      <div className="row">
        <h1>Topic notes</h1>
        <button className="link" onClick={() => window.print()}>
          Print / Save PDF
        </button>
      </div>
      <p>
        Search for a topic or select a course. Printing includes all matching
        notes and examples.
      </p>
      <div className="row filters">
        <input
          type="search"
          aria-label="Search notes"
          placeholder="Search notes, e.g. paging"
          value={query}
          onChange={(e) => find(e.target.value)}
        />
        <select
          aria-label="Choose course"
          value={subject}
          onChange={(e) => choose(e.target.value)}
        >
          <option value="">All courses</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>
      </div>
      {!matches.length && (
        <p>No topic found. Try a different keyword or choose All courses.</p>
      )}
      {matches.map((c) => (
        <section className="box" key={c.id}>
          <div className="row">
            <h2>{c.title}</h2>
            {c.lessons[0].practice?.length > 0 && (
              <button className="link" onClick={() => practice(c)}>
                Practice quiz <ArrowRight />
              </button>
            )}
          </div>
          {c.lessons.map((l, i) => (
            <article key={i}>
              <div className="row topicLine">
                <h3>{l.title}</h3>
                <LessonVideo compact course={c.id} lesson={l} />
              </div>
              <p>{l.text}</p>
              <p>
                <b>Example · </b>
                {l.example}
              </p>
              {l.note && <p className="takeaway">{l.note}</p>}
            </article>
          ))}
        </section>
      ))}
    </section>
  );
}

function Practice({ course, back }) {
  const questions = course.lessons.flatMap((l) =>
    l.practice.map((q) => ({ ...q, topic: l.title })),
  );
  const [part, changePart] = state(0);
  const size = 6,
    parts = Math.ceil(questions.length / size);
  function jump(to) {
    changePart(to);
    window.scrollTo(0, 0);
  }
  const [choices, pick] = state({}),
    [result, score] = state(null),
    [waiting, wait] = state(false),
    [error, message] = state("");
  const incomplete = questions.findIndex((_, i) => choices[i] === undefined);
  async function submit() {
    wait(true);
    message("");
    try {
      score(
        await api("practice", {
          id: course.id,
          answers: questions.map((_, i) => choices[i]),
        }),
      );
      jump(0);
    } catch (e) {
      message(e.message);
    } finally {
      wait(false);
    }
  }
  return (
    <section className="practice narrow">
      <button className="link" onClick={back}>
        <ArrowLeft />
        Back
      </button>
      <small>PRACTICE QUIZ</small>
      <h1>{course.title}</h1>
      {result ? (
        <section className="example" role="status">
          <h2>
            Score · {result.score} / {questions.length}
          </h2>
          <p>Review the explanations below.</p>
          <button
            className="primary"
            onClick={() => {
              jump(0);
              pick({});
              score(null);
            }}
          >
            Try again
          </button>
        </section>
      ) : (
        <p>
          Choose one answer per question. Practice scores don’t affect lesson
          progress.
        </p>
      )}
      <div className="quizParts" aria-label="Question groups">
        {Array.from({ length: parts }, (_, partIndex) => {
          const offset = partIndex * size,
            group = questions.slice(offset, offset + size);
          const total = group.filter((_, n) =>
            result
              ? result.review[offset + n].answer === choices[offset + n]
              : choices[offset + n] !== undefined,
          ).length;
          return (
            <button
              key={offset}
              aria-current={partIndex === part ? "step" : undefined}
              className={partIndex === part ? "active" : ""}
              onClick={() => jump(partIndex)}
            >
              Q{offset + 1}–{offset + group.length}
              <small>
                {total}/{group.length} {result ? "correct" : "done"}
              </small>
            </button>
          );
        })}
      </div>
      {questions.map((q, i) => {
        if (Math.floor(i / size) !== part) return null;
        const review = result?.review[i];
        return (
          <section key={i} id={"question-" + i} className="box">
            <small>
              {i + 1} / {questions.length} · {q.topic}
            </small>
            <h3>{q.question}</h3>
            {q.options.map((o, j) => (
              <button
                key={j}
                aria-pressed={choices[i] === j}
                className={
                  "option " +
                  (review?.answer === j
                    ? "right"
                    : choices[i] === j
                      ? review
                        ? "wrong"
                        : "active"
                      : "")
                }
                disabled={waiting || !!result}
                onClick={() => pick({ ...choices, [i]: j })}
              >
                {String.fromCharCode(65 + j)}. {o}
                {choices[i] === j ? " · Your choice" : ""}
              </button>
            ))}
            {review && (
              <p>
                <b>
                  {review.answer === choices[i]
                    ? "Correct. "
                    : "Correct answer · " + q.options[review.answer] + ". "}
                </b>
                {review.explanation}
              </p>
            )}
          </section>
        );
      })}
      <div className="row quizActions">
        <button disabled={part === 0} onClick={() => jump(part - 1)}>
          <ArrowLeft /> Previous
        </button>
        {part < parts - 1 && (
          <button className="primary" onClick={() => jump(part + 1)}>
            Next questions <ArrowRight />
          </button>
        )}
        {part === parts - 1 && incomplete !== -1 && (
          <button
            className="link"
            onClick={() => {
              changePart(Math.floor(incomplete / size));
              requestAnimationFrame(() =>
                document
                  .getElementById("question-" + incomplete)
                  ?.scrollIntoView({ block: "center" }),
              );
            }}
          >
            Go to unanswered Q{incomplete + 1}
          </button>
        )}
      </div>
      {error && <p role="alert">{error}</p>}
      {!result ? (
        <button
          className="primary"
          disabled={waiting || Object.keys(choices).length !== questions.length}
          onClick={submit}
        >
          Submit quiz ({Object.keys(choices).length}/{questions.length})
        </button>
      ) : (
        <button className="link" onClick={back}>
          Back to study
        </button>
      )}
    </section>
  );
}

function App() {
  const [origin, from] = state("Notes");
  function practice(c) {
    from(page);
    select(c.id);
    open("Practice");
  }
  const [pending, resume] = state(null);
  const [data, set] = state(null),
    [page, go] = state(location.hash === "#notes" ? "Notes" : "Home"),
    [modal, show] = state(""),
    [error, err] = state(""),
    [id, select] = state(""),
    [index, step] = state(0),
    [result, grade] = state(null),
    [search, filter] = state(""),
    [chat, say] = state([]),
    [busy, wait] = state(false),
    [count, number] = state(1);
  const load = async () => set(await api("home"));
  useEffect(() => {
    load().catch((e) => err(e.message));
  }, []);
  async function run(fn) {
    if (busy) return;
    wait(true);
    err("");
    try {
      await fn();
    } catch (e) {
      err(e.message);
    } finally {
      wait(false);
    }
  }
  function open(p) {
    err("");
    go(p);
    history.replaceState(
      null,
      "",
      location.pathname + location.search + (p === "Notes" ? "#notes" : ""),
    );
    filter("");
    window.scrollTo(0, 0);
  }
  if (!data) return <main>{error || "Opening Learnova…"}</main>;
  const { user, courses, enrolled, passed } = data;
  const mine = courses.filter((c) => enrolled.includes(c.id));
  const done = (c, i) => passed.some((p) => p.id === c.id && p.index === i);
  const progress = (c) => passed.filter((p) => p.id === c.id).length;
  const next = (c) => c.lessons.findIndex((_, i) => !done(c, i));
  const focus =
    mine.find((c) => next(c) >= 0) ||
    courses.find((c) => !enrolled.includes(c.id));
  const course = courses.find((c) => c.id === id),
    lesson = course?.lessons[index];
  const start = (c, i = Math.max(0, next(c))) => {
    if (!user) {
      resume({ c, i });
      return show("register");
    }
    run(async () => {
      if (!enrolled.includes(c.id)) {
        await api("enroll", { id: c.id });
        await load();
      }
      select(c.id);
      step(i);
      grade(null);
      open("Lesson");
    });
  };
  function ask(q) {
    if (!user) return show("register");
    run(async () => {
      const answer = await api("tutor", { q });
      say((old) => [{ q, ...answer }, ...old]);
    });
  }
  const nav = [
    ["Home", LayoutGrid],
    ["My courses", BookOpen],
    ["Notes", NotebookText],
    ["AI tutor", Sparkles],
  ];
  if (user?.instructor) nav.push(["Create course", Plus]);
  const register = modal === "register";
  const alert = error && <p role="alert">{error}</p>;
  return (
    <>
      <header>
        <div className="bar">
          <button className="brand" onClick={() => open("Home")}>
            <Layers size={30} />
            Learnova
          </button>
          <nav>
            {nav.map(([name, Icon]) => (
              <button
                key={name}
                className={page === name ? "active" : ""}
                onClick={() => open(name)}
              >
                <Icon />
                {name}
              </button>
            ))}
          </nav>
          {user ? (
            <button
              title="Sign out"
              aria-label="Sign out"
              onClick={() =>
                run(async () => {
                  await api("auth", { action: "logout" });
                  say([]);
                  await load();
                  open("Home");
                })
              }
            >
              <b className="avatar">{user.name[0].toUpperCase()}</b>
              <LogOut />
            </button>
          ) : (
            <button className="primary" onClick={() => show("login")}>
              Sign in <ArrowRight />
            </button>
          )}
        </div>
      </header>
      <main>
        {!modal && alert}
        {page === "Home" && (
          <>
            <div className="row">
              <h1>
                {user
                  ? "Welcome, " + user.name.split(" ")[0]
                  : "Learning dashboard"}
              </h1>
              <button className="link" onClick={() => open("AI tutor")}>
                <Sparkles />
                Ask AI tutor
              </button>
            </div>
            <section className="hero">
              <small>
                <GraduationCap />
                {focus
                  ? enrolled.includes(focus.id)
                    ? "CONTINUE LEARNING"
                    : "RECOMMENDED COURSE"
                  : "ALL COURSES COMPLETE"}
              </small>
              <h2>{focus?.title || "You did it!"}</h2>
              <p>
                {focus
                  ? "Lesson " +
                    (next(focus) + 1) +
                    " of " +
                    focus.lessons.length +
                    "   ·   " +
                    focus.lessons[next(focus)].title
                  : passed.length + " lessons completed"}
              </p>
              <button
                className="primary"
                onClick={() => (focus ? start(focus) : open("My courses"))}
              >
                {focus
                  ? enrolled.includes(focus.id)
                    ? "Resume lesson"
                    : "Start learning"
                  : "Review courses"}
                <ArrowRight />
              </button>
            </section>
          </>
        )}
        {["Home", "My courses"].includes(page) && (
          <>
            <div className="row">
              <h2>{page === "Home" ? "Explore courses" : "My courses"}</h2>
              <label className="search">
                <Search />
                <input
                  type="search"
                  placeholder="Search courses"
                  aria-label="Search courses"
                  value={search}
                  onChange={(e) => filter(e.target.value)}
                />
              </label>
            </div>
            {page === "My courses" && (
              <p>
                {mine.length} enrolled · {passed.length} lessons passed ·{" "}
                {mine.filter((c) => next(c) < 0).length} courses completed
              </p>
            )}
            <div className="grid">
              {courses.map(
                (c, i) =>
                  (page === "Home" || mine.includes(c)) &&
                  [c.title, c.category, ...c.lessons.map((l) => l.title)]
                    .join(" ")
                    .toLowerCase()
                    .includes(search.toLowerCase()) && (
                    <button
                      className="card"
                      key={c.id}
                      onClick={() => start(c)}
                    >
                      <Art i={i} />
                      <div className="body">
                        <small>{c.category}</small>
                        <h3>{c.title}</h3>
                        {enrolled.includes(c.id) && (
                          <progress
                            max={c.lessons.length}
                            value={progress(c)}
                          />
                        )}
                        <div className="row">
                          <span>
                            <BookOpen />
                            {enrolled.includes(c.id) ? progress(c) + " / " : ""}
                            {c.lessons.length} lessons
                          </span>
                          <strong>
                            {next(c) < 0
                              ? "Review"
                              : enrolled.includes(c.id)
                                ? "Resume"
                                : "Start"}
                            <ArrowRight />
                          </strong>
                        </div>
                      </div>
                    </button>
                  ),
              )}
            </div>
            <div className="empty">
              {search
                ? "No matching courses."
                : "Start a course to see it here."}
              <button className="link" onClick={() => open("Home")}>
                Explore courses
              </button>
            </div>
          </>
        )}
        {page === "Notes" && <Notes courses={courses} practice={practice} />}
        {page === "Practice" && (
          <Practice course={course} back={() => open(origin)} />
        )}
        {page === "Lesson" && (
          <>
            <button className="link" onClick={() => open("My courses")}>
              <ArrowLeft /> My courses
            </button>
            <h1>{course.title}</h1>
            <div className="layout">
              <aside className="box">
                <small>
                  LESSON {index + 1} OF {course.lessons.length}
                </small>
                <select
                  className="lessonSelect"
                  aria-label="Choose lesson"
                  value={index}
                  onChange={(e) => start(course, Number(e.target.value))}
                >
                  {course.lessons.map((l, i) => (
                    <option key={i} value={i}>
                      {done(course, i) ? "✓ " : ""}
                      {i + 1}. {l.title}
                    </option>
                  ))}
                </select>
                <div className="lessonList">
                  {course.lessons.map((l, i) => (
                    <button
                      key={i}
                      className={index === i ? "active" : ""}
                      onClick={() => start(course, i)}
                    >
                      {done(course, i) ? <CheckCircle /> : i + 1}
                      {l.title}
                    </button>
                  ))}
                </div>
                {lesson.practice?.length > 0 && (
                  <button className="link" onClick={() => practice(course)}>
                    Practice quiz <ArrowRight />
                  </button>
                )}
              </aside>
              <article className="box">
                <div className="row topicLine">
                  <h2>{lesson.title}</h2>
                  <LessonVideo
                    key={lesson.title}
                    course={course.id}
                    lesson={lesson}
                  />
                </div>
                <p>{lesson.text}</p>
                <section className="example">
                  <b>Worked example</b>
                  <p>{lesson.example}</p>
                </section>
                {lesson.note && (
                  <p className="takeaway">
                    <b>Revision note · </b>
                    {lesson.note}
                  </p>
                )}
                <h3>{lesson.question}</h3>
                {lesson.options.map((o, i) => (
                  <button
                    key={i}
                    disabled={busy}
                    className="option"
                    onClick={() =>
                      run(async () => {
                        const r = await api("quiz", { id, index, choice: i });
                        grade({ ...r, i });
                        await load();
                      })
                    }
                  >
                    {String.fromCharCode(65 + i)}. {o}
                  </button>
                ))}
                {result && (
                  <p role="status">
                    {result.correct
                      ? "Correct! Lesson completed."
                      : "Try again. Review the worked example above."}
                  </p>
                )}
                <div className="row">
                  <button
                    className="link"
                    onClick={() => {
                      open("AI tutor");
                      ask("Explain " + lesson.title);
                    }}
                  >
                    <Sparkles />
                    Explain with tutor
                  </button>
                  {done(course, index) && (
                    <button
                      className="primary"
                      onClick={() =>
                        next(course) < 0 ? open("My courses") : start(course)
                      }
                    >
                      {next(course) < 0 ? "Finish course" : "Next lesson"}
                      <ArrowRight />
                    </button>
                  )}
                </div>
              </article>
            </div>
          </>
        )}
        {page === "AI tutor" && (
          <section className="box narrow">
            <Sparkles />
            <h1>AI tutor</h1>
            <p>
              {data.model
                ? "Local AI with course references"
                : "Lesson search · Find a relevant explanation and worked example."}
            </p>
            <form
              className="row"
              onSubmit={(e) => {
                e.preventDefault();
                ask(e.target.q.value);
                e.target.reset();
              }}
            >
              <input
                name="q"
                placeholder="Ask about a course topic…"
                required
                maxLength={500}
              />
              <button className="primary" disabled={busy} aria-label="Ask">
                <Send />
              </button>
            </form>
            {["What is BFS?", "Precision and recall", "Explain middleware"].map(
              (q) => (
                <button key={q} className="chip" onClick={() => ask(q)}>
                  {q}
                </button>
              ),
            )}
            {busy && <p>Checking the lessons…</p>}
            {chat.map((a, i) => (
              <section className="example" key={i}>
                <b>{a.q}</b>
                <p>{a.answer}</p>
                <small>{[a.mode, a.source].filter(Boolean).join(" · ")}</small>
              </section>
            ))}
          </section>
        )}
        {page === "Create course" && user?.instructor && (
          <form
            className="box narrow"
            onSubmit={(e) => {
              e.preventDefault();
              const d = new FormData(e.target);
              run(async () => {
                const lessons = Array.from({ length: count }, (_, i) => {
                  const get = (k) => d.get(k + i);
                  return {
                    title: get("title"),
                    text: get("text"),
                    example: get("example"),
                    question: get("question"),
                    options: ["A", "B", "C"].map(get),
                    answer: Number(get("answer")),
                  };
                });
                await api("courses", {
                  title: d.get("title"),
                  category: d.get("category"),
                  lessons,
                });
                await load();
                number(1);
                open("Home");
              });
            }}
          >
            <h1>Create course</h1>
            <input
              name="title"
              placeholder="Course title"
              required
              maxLength={75}
            />
            <input
              name="category"
              placeholder="Category"
              required
              maxLength={40}
            />
            {Array.from({ length: count }, (_, i) => (
              <section key={i}>
                <h3>Lesson {i + 1}</h3>
                {["title", "text", "example", "question", "A", "B", "C"].map(
                  (k) => (
                    <textarea
                      key={k}
                      required
                      name={k + i}
                      placeholder={
                        k.length === 1 ? "Option " + k : "Lesson " + k
                      }
                      rows={k === "text" ? 5 : 1}
                    />
                  ),
                )}
                Correct answer{" "}
                <select name={"answer" + i}>
                  {["A", "B", "C"].map((k, j) => (
                    <option key={k} value={j}>
                      {k}
                    </option>
                  ))}
                </select>
              </section>
            ))}
            <div className="row">
              <button
                type="button"
                disabled={count >= 12}
                onClick={() => number(count + 1)}
              >
                + Add lesson
              </button>
              <button className="primary" disabled={busy}>
                Publish course
              </button>
            </div>
          </form>
        )}
      </main>
      {modal && (
        <div className="overlay">
          <form
            className="box"
            onSubmit={(e) => {
              e.preventDefault();
              const body = Object.fromEntries(new FormData(e.target));
              run(async () => {
                await api("auth", { ...body, action: modal });
                if (pending) {
                  const { c, i } = pending;
                  await api("enroll", { id: c.id });
                  select(c.id);
                  step(i);
                  grade(null);
                  open("Lesson");
                  resume(null);
                }
                await load();
                show("");
              });
            }}
          >
            <div className="row">
              <h2>{register ? "Create account" : "Sign in"}</h2>
              <button
                type="button"
                aria-label="Close"
                onClick={() => {
                  resume(null);
                  show("");
                  err("");
                }}
              >
                <X />
              </button>
            </div>
            <p>Save lessons and track your progress.</p>
            {alert}
            {register && (
              <input
                name="name"
                required
                placeholder="Your name"
                maxLength={40}
              />
            )}
            <input name="email" required type="email" placeholder="Email" />
            <input
              name="password"
              required
              type="password"
              minLength={8}
              placeholder="Password (8+ characters)"
            />
            {register && (
              <input
                name="code"
                type="password"
                placeholder="Instructor code (optional)"
              />
            )}
            <button className="primary" disabled={busy}>
              {register ? "Create account" : "Sign in"}
            </button>
            <button
              type="button"
              className="link"
              onClick={() => {
                show(register ? "login" : "register");
                err("");
              }}
            >
              {register ? "Sign in instead" : "Create account"}
            </button>
          </form>
        </div>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
