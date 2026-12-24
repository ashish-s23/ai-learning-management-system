import React, { useEffect, useRef, useState } from "react";
import { CirclePlay, X, Captions } from "lucide-react";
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
            <Captions /> AI narration · English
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
            autoPlay
            aria-label={clip.title}
            src={"/videos/" + clip.file + ".mp4"}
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
            <a href={"/videos/" + clip.file + ".mp4"}>open the MP4</a>.
          </p>
        )}
        {!failed && (
          <p className="mobileCaption">{clip.scenes[active]?.text}</p>
        )}
        <details open={failed || undefined}>
          <summary>Transcript</summary>
          {clip.scenes.map(({ start, text }, i) => (
            <button
              key={i}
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
