import React, { useEffect, useRef, useState } from "react";
import { CirclePlay, X, Captions } from "lucide-react";
import dubbing from "./hinglish.json";
import catalog from "./videos.json";

const clock = (s) =>
  Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");

export default function LessonVideo({ course, lesson, compact = false }) {
  const clip = catalog[course]?.find((v) => v.title === lesson.title);
  const [open, show] = useState(false);
  if (!clip) return null;
  return (
    <>
      <button
        className={compact ? "watchCompact" : "watchLesson"}
        onClick={() => show(true)}
        aria-label={"Watch video: " + clip.title}
      >
        <CirclePlay aria-hidden="true" />
        <span>Watch video</span>
        <span className="clipTime">{clock(Math.ceil(clip.duration))}</span>
      </button>
      {open && <Player clip={clip} close={() => show(false)} />}
    </>
  );
}

function Player({ clip, close }) {
  const [voice, setVoice] = useState(() => {
    try {
      return localStorage.getItem("learnova.voice") === "en" ? "en" : "hi";
    } catch {
      return "hi";
    }
  });
  const position = useRef(null);
  const src = (voice === "hi" ? "/hinglish/" : "/videos/") + clip.file + ".mp4";
  const scenes = clip.scenes.map((scene, i) => ({
    ...scene,
    text: voice === "hi" ? dubbing[clip.file][i] : scene.text,
  }));
  function changeVoice(language) {
    const media = player.current;
    position.current = media
      ? {
          seconds: media.currentTime,
          paused: media.paused,
          rate: media.playbackRate,
        }
      : null;
    setFailed(false);
    setVoice(language);
    try {
      localStorage.setItem("learnova.voice", language);
    } catch {}
  }
  function resume() {
    const saved = position.current;
    if (!saved) return;
    const media = player.current;
    media.currentTime = saved.seconds;
    media.playbackRate = saved.rate;
    if (!saved.paused) media.play().catch(() => {});
    position.current = null;
  }
  const dialog = useRef(null);
  const player = useRef(null);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const el = dialog.current;
    el.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
      el.close();
    };
  }, []);
  function seek(time) {
    const media = player.current;
    media.currentTime = time;
    media.play().catch(() => {});
  }
  return (
    <dialog
      ref={dialog}
      className="player"
      aria-label={clip.title + " video"}
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
    >
      <section>
        <div className="row">
          <small>
            <Captions /> AI voice
            <select
              aria-label="AI voice"
              value={voice}
              onChange={(e) => changeVoice(e.target.value)}
            >
              <option value="hi">Hinglish</option>
              <option value="en">English</option>
            </select>
          </small>
          <button aria-label="Close video" onClick={close}>
            <X />
          </button>
        </div>
        <h2>{clip.title}</h2>
        {!failed ? (
          <video
            ref={player}
            controls
            playsInline
            key={src}
            onLoadedMetadata={resume}
            autoPlay={!position.current?.paused}
            aria-label={clip.title}
            src={src}
            onError={() => setFailed(true)}
            onTimeUpdate={(e) =>
              setActive(
                clip.scenes.findLastIndex(
                  (s) => s.start <= e.currentTarget.currentTime,
                ),
              )
            }
          />
        ) : (
          <p role="alert">
            Video playback is unavailable. Read the transcript below or{" "}
            <a href={src}>open the MP4</a>.
          </p>
        )}
        {!failed && (
          <p className="mobileCaption" lang={voice}>
            {scenes[active]?.text}
          </p>
        )}
        <details open={failed || undefined}>
          <summary>Transcript</summary>
          {scenes.map(({ start, text }, i) => (
            <button
              key={i}
              lang={voice}
              disabled={failed}
              className={"cue " + (i === active ? "playing" : "")}
              onClick={() => seek(start)}
            >
              <b>{clock(start)}</b>
              {text}
            </button>
          ))}
        </details>
      </section>
    </dialog>
  );
}
