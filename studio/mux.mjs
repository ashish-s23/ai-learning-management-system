// Assemble the alternate voice using stream copies. No TTS or network access in CI.
import ffmpeg from "@ffmpeg-installer/ffmpeg";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
const catalog = JSON.parse(readFileSync("videos.json", "utf8"));
mkdirSync("public/hinglish", { recursive: true });
for (const lessons of Object.values(catalog)) {
  let time = 0,
    track;
  for (const [i, clip] of lessons.entries()) {
    if (i % 4 === 0) {
      time = 0;
      track = "studio/audio/" + clip.file + ".m4a";
    }
    const duration = Math.ceil(clip.duration * 4) / 4;
    execFileSync(ffmpeg.path, [
      "-loglevel",
      "error",
      "-y",
      "-i",
      "public/videos/" + clip.file + ".mp4",
      "-ss",
      String(time),
      "-i",
      track,
      "-t",
      String(duration),
      "-map",
      "0:v:0",
      "-map",
      "1:a:0",
      "-c",
      "copy",
      "-metadata:s:a:0",
      "language=hin",
      "-movflags",
      "+faststart",
      "public/hinglish/" + clip.file + ".mp4",
    ]);
    time += duration;
  }
}
