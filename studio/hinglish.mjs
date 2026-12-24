// Each entry follows the three scene boundaries in the English original.
import { readFileSync, writeFileSync } from "node:fs";
const clips = JSON.parse(readFileSync("videos.json", "utf8"));
const lines = {};
for (const [i, lessons] of Object.values(clips).entries()) {
  const script = readFileSync("studio/hi/" + i + ".txt", "utf8")
    .trim()
    .split(/\r?\n/);
  if (script.length !== lessons.length * 3 || script.some((s) => !s.trim()))
    throw Error("Missing line for course " + i);
  lessons.forEach(({ file }, j) => {
    lines[file] = script.slice(j * 3, j * 3 + 3);
  });
}
writeFileSync("hinglish.json", JSON.stringify(lines, null, 2) + "\n");
