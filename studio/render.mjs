import { createCanvas, GlobalFonts } from "@napi-rs/canvas";
import ffmpeg from "@ffmpeg-installer/ffmpeg";
import fs from "node:fs";
import { spawnSync } from "node:child_process";
import { courses } from "../courses.js";
const [folder, groups] = process.argv.slice(2);
for (const [weight, name] of [
  [500, "Book"],
  [700, "Heavy"],
]) {
  if (
    !GlobalFonts.registerFromPath(
      "studio/node_modules/@fontsource/inter/files/inter-latin-" +
        weight +
        "-normal.woff",
      name,
    )
  )
    throw Error("Missing font");
}
const canvas = createCanvas(960, 540),
  g = canvas.getContext("2d");
const rounded = (x, y, w, h, r, color) => {
  g.fillStyle = color;
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
};
function label(
  text,
  x,
  y,
  size,
  color = "#fff",
  align = "left",
  width = 865,
  font = "Heavy",
) {
  do {
    g.font = size-- + "px " + font;
  } while (g.measureText(text).width > width && size > 13);
  g.fillStyle = color;
  g.textAlign = align;
  g.fillText(text, x, y);
}
function frame(c, topic, scenes, i, phase) {
  const color = ["#88f0d2", "#ffbb85", "#beb2ff"][c % 3];
  rounded(0, 0, 960, 540, 0, "#101834");
  for (let j = 0; j < 15; j++) {
    g.beginPath();
    g.ellipse(
      931,
      18,
      225 - j * 3,
      65 + j * 2,
      -0.84 + j * 0.035,
      0,
      Math.PI * 2,
    );
    g.strokeStyle = color + "40";
    g.lineWidth = 1.5;
    g.stroke();
  }
  label("LEARNOVA   /   " + courses[c].title.toUpperCase(), 46, 51, 19, color);
  label(topic, 46, 109, 42, "white", "left", 850);
  const focus = scenes[i][0];
  rounded(44, 144, 872, 180, 22, "#222e54");
  for (let k = 0; k < 3; k++)
    rounded(68 + k * 42, 167, 34, 6, 3, k <= i ? color : "#586384");
  label("0" + (i + 1) + "    /    03", 887, 181, 18, color, "right");
  const parts = focus.split(" ");
  let all = focus;
  if (parts.length >= 3 && phase < 2)
    all = parts.slice(0, Math.ceil((parts.length * (phase + 1)) / 3)).join(" ");
  label(all, 480, 267, 61, color, "center", 815);
  const caption = scenes[i][1];
  let size = 32,
    lines;
  do {
    lines = [""];
    g.font = size + "px Book";
    for (const word of caption.split(" ")) {
      let line = (lines.at(-1) + " " + word).trim();
      if (g.measureText(line).width > 860) lines.push(word);
      else lines[lines.length - 1] = line;
    }
    if (lines.length <= 4) break;
    size--;
  } while (size > 22);
  if (lines.length > 4) throw Error(caption);
  lines.forEach((l, j) =>
    label(
      l,
      480,
      420 + (j - (lines.length - 1) / 2) * (size + 9),
      size,
      "#f2f5ff",
      "center",
      870,
      "Book",
    ),
  );
  rounded(44, 514, 872, 4, 2, "#35426b");
  rounded(44, 514, (872 * (i + (phase + 1) / 3)) / 3, 4, 2, color);
  return canvas.toBuffer("image/png");
}
const scripts = fs
  .readFileSync("studio/lessons.txt", "utf8")
  .trim()
  .split("#")
  .slice(1);
fs.mkdirSync("public/videos", { recursive: true });
for (const block of scripts) {
  const [id, ...lines] = block.trim().split("\n");
  if (!groups.includes(id)) continue;
  if (lines.length !== 36) throw Error(id);
  for (let j = 0; j < 12; j++) {
    const file = id + "-" + j,
      output = "public/videos/" + file + ".mp4";
    if (fs.existsSync(output)) continue;
    const times = JSON.parse(fs.readFileSync(folder + "/" + file + ".json"));
    const scenes = lines.slice(3 * j, 3 * j + 3).map((l) => l.split("|"));
    const topic = courses[+id].lessons[j].title;
    let frames = [],
      last = 0;
    times.forEach((time, i) => {
      const end = Math.ceil(time * 4);
      for (let p = 0; p < 3; p++) {
        const png = frame(+id, topic, scenes, i, p);
        frames.push(...Array(p === 2 ? end - last - 2 : 1).fill(png));
      }
      last = end;
    });
    const proc = spawnSync(
      ffmpeg.path,
      [
        "-loglevel",
        "error",
        "-f",
        "image2pipe",
        "-framerate",
        "4",
        "-vcodec",
        "png",
        "-i",
        "pipe:0",
        "-i",
        folder + "/" + file + ".wav",
        "-c:v",
        "libx264",
        "-threads",
        "2",
        "-preset",
        "veryfast",
        "-crf",
        "23",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-b:a",
        "40k",
        "-movflags",
        "+faststart",
        "-metadata",
        "title=" + topic,
        "-y",
        folder + "/" + file + ".mp4",
      ],
      { input: Buffer.concat(frames) },
    );
    if (proc.status !== 0) throw Error(proc.stderr?.toString() || proc.error);
    fs.copyFileSync(folder + "/" + file + ".mp4", output);
    console.log(file, fs.statSync(output).size);
  }
}
