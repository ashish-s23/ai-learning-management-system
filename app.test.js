import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { retrieve } from "./tutor.js";
import { courses } from "./courses.js";
delete process.env.MONGODB_URI;
delete process.env.OLLAMA_MODEL;
process.env.DB_FILE = ":memory:";
process.env.INSTRUCTOR_CODE = "test-only";
const app = (await import("./server.js")).default;
test("Atlas API", async (t) => {
  const s = app.listen(0, "127.0.0.1");
  await once(s, "listening");
  t.after(() => s.close());
  let cookie = "";
  async function call(path, body, status = 200) {
    const r = await fetch(
      "http://127.0.0.1:" + s.address().port + "/api/" + path,
      {
        headers: { cookie, "Content-Type": "application/json" },
        method: body ? "POST" : "GET",
        body: JSON.stringify(body),
      },
    );
    assert.equal(r.status, status, path);
    if (r.headers.has("set-cookie"))
      cookie = r.headers.get("set-cookie").split(";")[0];
    return r.json();
  }
  const user = {
    name: "Sample",
    email: "a@example.org",
    password: "test-password",
    action: "register",
  };
  const id = "course0";
  await t.test("access controls", async () => {
    await call("enroll", { id }, 401);
    await call("auth", user);
    await call("courses", {}, 403);
    assert.ok(!("answer" in (await call("home")).courses[0].lessons[0]));
  });
  await t.test("enrollment, scoring and duplicate submissions", async () => {
    const body = { id, index: 0, choice: 1 };
    await call("quiz", body, 400);
    await call("enroll", { id });
    assert.equal((await call("quiz", { ...body, choice: 0 })).correct, false);
    assert.equal((await call("home")).passed.length, 0);
    await call("quiz", body);
    await call("quiz", body);
    assert.equal((await call("home")).passed.length, 1);
  });
  await t.test("tutor retrieval", async () => {
    assert.match(
      (await call("tutor", { q: "What is BFS?" })).source,
      /Breadth/,
    );
    assert.ok(!(await call("tutor", { q: "dinosaur" })).source);
  });
  await t.test(
    "instructor publishing and separate student progress",
    async () => {
      await call("auth", { action: "logout" });
      await call("auth", {
        ...user,
        email: "b@example.org",
        code: "test-only",
      });
      assert.equal((await call("home")).passed.length, 0);
      await call("courses", { ...courses[0], title: "New class" });
      await call("auth", { action: "logout" });
      await call("auth", { ...user, action: "login" });
      const data = await call("home");
      assert.equal(data.courses.length, 10);
      assert.equal(data.passed.length, 1);
    },
  );
});
test("Practice quizzes grade all topics without revealing answers upfront", async (t) => {
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => server.close());
  const url = "http://127.0.0.1:" + server.address().port + "/api/";
  const data = await (await fetch(url + "home")).json();
  const submit = (id, answers) =>
    fetch(url + "practice", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id, answers }),
    });
  assert.equal((await submit("course0", [1])).status, 400);
  assert.equal((await submit("course0", Array(24).fill(3))).status, 400);
  for (const course of courses) {
    const questions = course.lessons.flatMap((l) => l.practice);
    const publicLessons = data.courses.find((c) => c.id === course.id).lessons;
    assert.equal(questions.length, 24);
    assert.equal(publicLessons.length, 12);
    assert.equal(new Set(publicLessons.map((l) => l.title)).size, 12);
    for (const l of publicLessons) {
      assert.equal(l.practice.length, 2);
      assert.ok(l.text && l.example && l.question);
      assert.ok(!("answer" in l));
      assert.equal(new Set(l.options).size, 3);
      assert.ok(l.note);
      for (const p of l.practice)
        assert.deepEqual(Object.keys(p).sort(), ["options", "question"]);
    }
    for (const q of questions) {
      assert.equal(new Set(q.options).size, 3);
      assert.ok(q.explanation);
    }
    for (const offset of [0, 1]) {
      const result = await (
        await submit(
          course.id,
          questions.map((q) => (q.answer + offset) % 3),
        )
      ).json();
      assert.equal(result.score, offset ? 0 : 24);
      assert.equal(result.review.length, 24);
    }
  }
});

test("Every checkpoint and both review questions belong to a distinct lesson topic", () => {
  const all = courses.flatMap((c) => c.lessons);
  assert.equal(all.length, 108);
  const prompts = all.flatMap((l) => [
    l.question,
    ...l.practice.map((q) => q.question),
  ]);
  assert.equal(new Set(prompts).size, 324);
  for (const lesson of all) {
    assert.ok([0, 1, 2].includes(lesson.answer));
    assert.equal(retrieve("Explain " + lesson.title, courses).l, lesson);
  }
});
