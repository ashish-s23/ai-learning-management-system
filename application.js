import express from "express";
import { randomUUID, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

import { courses } from "./courses.js";
import { tutor } from "./tutor.js";
const derive = promisify(scrypt);
export function createApp(db, hosted = false) {
  const app = express();
  if (!hosted) app.use(express.static("public"));
  app.use(express.json({ limit: "64kb" }));
  const string = (x, max = 100) =>
    typeof x === "string" && x.trim().length > 0 && x.length <= max;
  const fail = (res, error, status = 400) => res.status(status).json({ error });
  const limits = new Map();
  setInterval(() => limits.clear(), 60000).unref();
  app.use("/api", async (req, res, next) => {
    res.set("Cache-Control", "no-store");
    if (req.method === "POST" && !req.is("application/json"))
      return fail(res, "Expected JSON");
    const key = req.ip + req.path;
    limits.set(key, (limits.get(key) || 0) + 1);
    if (limits.get(key) > 60) return fail(res, "Try again in a minute", 429);
    req.sid =
      "session:" +
      (/(?:^|; *)sid=([a-f0-9]{64})/.exec(req.headers.cookie || "")?.[1] || "");
    const session = req.sid.length > 8 && (await db.get(req.sid));
    if (session?.expires > Date.now()) req.user = session.user;
    next();
  });
  const catalog = async () => [...courses, ...(await db.list("course:"))];
  app.post("/api/auth", async (req, res) => {
    const { action, name, password, code } = req.body;
    if (action === "logout") {
      await db.remove(req.sid);
      res.clearCookie("sid");
      return res.json({});
    }
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();
    if (
      !/^\S+@\S+\.\S+$/.test(email) ||
      email.length > 180 ||
      !string(password, 128) ||
      password.length < 8
    )
      return fail(
        res,
        "Enter a valid email and a password of 8–128 characters.",
      );
    const key = "user:" + email;
    let account = await db.get(key);
    if (action === "register") {
      if (!string(name, 40)) return fail(res, "Enter your name.");
      if (code && code !== process.env.INSTRUCTOR_CODE)
        return fail(res, "Invalid instructor code.");
      const salt = randomBytes(16).toString("hex");
      account = {
        id: randomUUID(),
        name: name.trim(),
        instructor: !!code,
        salt,
        hash: (await derive(password, salt, 64)).toString("hex"),
      };
      if (!(await db.add(key, account)))
        return fail(res, "Email already registered.", 409);
    } else if (
      action !== "login" ||
      !account ||
      !timingSafeEqual(
        await derive(password, account.salt, 64),
        Buffer.from(account.hash, "hex"),
      )
    )
      return fail(res, "Incorrect email or password.", 401);
    const { id, name: display, instructor } = account;
    const token = randomBytes(32).toString("hex"),
      maxAge = 604800000;
    await db.add("session:" + token, {
      user: { id, name: display, instructor },
      expires: Date.now() + maxAge,
    });
    res
      .cookie("sid", token, {
        httpOnly: true,
        sameSite: "strict",
        maxAge,
        secure: hosted || process.env.SECURE_COOKIE === "true",
      })
      .json({ ok: true });
  });
  app.get("/api/home", async (req, res) => {
    const u = req.user;
    const list = (await catalog()).map((c) => ({
      ...c,
      lessons: c.lessons.map(({ answer, practice, ...lesson }) => ({
        ...lesson,
        practice: practice?.map(({ question, options }) => ({
          question,
          options,
        })),
      })),
    }));
    res.json({
      user: u,
      courses: list,
      enrolled: u ? await db.list("join:" + u.id + ":") : [],
      passed: u ? await db.list("pass:" + u.id + ":") : [],
      model: !!process.env.OLLAMA_MODEL,
    });
  });
  // Practice is open to readers and never changes enrollment or passes.
  app.post("/api/practice", (req, res) => {
    const { id, answers } = req.body;
    const questions = courses
      .find((c) => c.id === id)
      ?.lessons.flatMap((l) => l.practice);
    if (
      !questions ||
      !Array.isArray(answers) ||
      answers.length !== questions.length ||
      !answers.every((a) => [0, 1, 2].includes(a))
    )
      return fail(res, "Choose one answer per question.");
    res.json({
      score: questions.filter((q, i) => q.answer === answers[i]).length,
      review: questions.map(({ answer, explanation }) => ({
        answer,
        explanation,
      })),
    });
  });
  app.use("/api", (req, res, next) =>
    req.user ? next() : fail(res, "Please sign in first.", 401),
  );
  app.post("/api/courses", async (req, res) => {
    if (!req.user.instructor)
      return fail(res, "Instructor access required.", 403);
    const { title, category, lessons } = req.body;
    if (
      !string(title, 75) ||
      !string(category, 40) ||
      !Array.isArray(lessons) ||
      !lessons.length ||
      lessons.length > 12 ||
      !lessons.every(
        (l) =>
          l &&
          string(l.title) &&
          string(l.text, 2000) &&
          string(l.example, 800) &&
          string(l.question, 300) &&
          Array.isArray(l.options) &&
          l.options.length === 3 &&
          l.options.every((o) => string(o, 150)) &&
          new Set(l.options.map((o) => o.trim())).size === 3 &&
          [0, 1, 2].includes(l.answer),
      )
    )
      return fail(
        res,
        "Check all lesson fields and provide three distinct options.",
      );
    const id = randomUUID();
    await db.add("course:" + id, {
      id,
      title,
      category,
      lessons: lessons.map(
        ({ title, text, example, question, options, answer }) => ({
          title,
          text,
          example,
          question,
          options,
          answer,
        }),
      ),
    });
    res.json({ id });
  });
  app.post("/api/enroll", async (req, res) => {
    const { id } = req.body;
    if (!(await catalog()).some((c) => c.id === id))
      return fail(res, "Unknown course");
    await db.add("join:" + req.user.id + ":" + id, id);
    res.json({ ok: true });
  });
  app.post("/api/quiz", async (req, res) => {
    const { id, index, choice } = req.body;
    const lesson = (await catalog()).find((c) => c.id === id)?.lessons[index];
    if (
      !Number.isInteger(index) ||
      !lesson ||
      ![0, 1, 2].includes(choice) ||
      !(await db.get("join:" + req.user.id + ":" + id))
    )
      return fail(res, "Check enrollment and choice.");
    const correct = choice === lesson.answer;
    if (correct)
      await db.add("pass:" + req.user.id + ":" + id + ":" + index, {
        id,
        index,
        date: new Date(),
      });
    res.json({ correct });
  });
  app.post("/api/tutor", async (req, res) => {
    if (!string(req.body.q, 500))
      return fail(res, "Enter a question up to 500 characters.");
    res.json(await tutor(req.body.q, await catalog()));
  });
  app.use((err, req, res, next) =>
    fail(
      res,
      err.status === 413
        ? "Course too large. Shorten the lessons."
        : "Unable to process request.",
      err.status || 500,
    ),
  );
  return app;
}
