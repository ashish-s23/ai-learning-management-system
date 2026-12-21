import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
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
      assert.equal(data.courses.length, 4);
      assert.equal(data.passed.length, 1);
    },
  );
});
