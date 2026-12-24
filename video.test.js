import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { courses } from "./courses.js";
import clips from "./videos.json" with { type: "json" };
test("Each built-in lesson has a distinct playable MP4 asset and a timed transcript", () => {
  const used = new Set();
  for (const course of courses) {
    const videos = clips[course.id];
    assert.equal(videos.length, course.lessons.length);
    course.lessons.forEach((lesson, i) => {
      const clip = videos[i];
      assert.equal(clip.title, lesson.title);
      assert.ok(!used.has(clip.file));
      used.add(clip.file);
      assert.equal(clip.scenes.length, 3);
      assert.equal(clip.scenes[0].start, 0);
      clip.scenes.forEach((scene, j) => {
        assert.ok(scene.text.trim() && scene.start < clip.duration);
        if (j) assert.ok(scene.start > clip.scenes[j - 1].start);
      });
      const data = readFileSync("public/videos/" + clip.file + ".mp4");
      assert.equal(data.toString("ascii", 4, 8), "ftyp");
      assert.ok(data.includes("avc1") && data.includes("mp4a"));
      assert.ok(data.indexOf("moov") < data.indexOf("mdat"));
    });
  }
  assert.equal(used.size, 108);
});

test("Hinglish narration covers every scene and includes each course audio track", () => {
  for (const [i, lessons] of Object.values(clips).entries()) {
    const lines = readFileSync("studio/hi/" + i + ".txt", "utf8")
      .trim()
      .split(/\r?\n/);
    assert.equal(lines.length, lessons.length * 3);
    assert.ok(lines.every((line) => /[\u0900-\u097f]/.test(line)));
    for (let j = 0; j < lessons.length; j += 4) {
      const track = readFileSync("studio/audio/" + lessons[j].file + ".m4a");
      assert.ok(
        track.includes("mp4a") &&
          track.includes("mdat") &&
          track.length > 100000,
      );
    }
  }
});
