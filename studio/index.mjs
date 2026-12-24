import fs from "node:fs";
import { courses } from "../courses.js";
const folder = process.argv[2];
const index = {};
for (const block of fs
  .readFileSync("studio/lessons.txt", "utf8")
  .trim()
  .split("#")
  .slice(1)) {
  const [id, ...lines] = block.trim().split("\n");
  const course = courses[Number(id)];
  index[course.id] = course.lessons.map((lesson, i) => {
    const file = id + "-" + i;
    const ends = JSON.parse(fs.readFileSync(folder + "/" + file + ".json"));
    return {
      file,
      title: lesson.title,
      duration: ends.at(-1),
      scenes: lines
        .slice(i * 3, i * 3 + 3)
        .map((line, j) => ({
          start: j === 0 ? 0 : Math.ceil(ends[j - 1] * 4) / 4,
          text: line.split("|")[1],
        })),
    };
  });
}
fs.writeFileSync("videos.json", JSON.stringify(index, null, 2) + "\n");
