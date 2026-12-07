import { useEffect, useRef, useState, type CSSProperties } from "react";
import DancingDitto from "./DancingDitto";
import "./fiesta.css";

type Colors = { background: string; border: string };
type SoundStatus = "idle" | "playing" | "blocked" | "missing";

const PALETTES: Colors[] = [
  { background: "#f6a8ce", border: "#783cc7" },
  { background: "#91e6d0", border: "#ed3f69" },
  { background: "#ffe078", border: "#2674ca" },
  { background: "#ff9ea8", border: "#e94879" },
  { background: "#ffb17a", border: "#653ac2" },
  { background: "#a9e77d", border: "#e33d59" },
  { background: "#ffc09a", border: "#d443a8" },
];

function nextColors(previous: Colors): Colors {
  const choices = PALETTES.filter((palette) => palette.background !== previous.background);
  return choices[Math.floor(Math.random() * choices.length)];
}

export default function Fiesta() {
  const [started, setStarted] = useState(false);
  const [colors, setColors] = useState<Colors>(PALETTES[0]);
  const [sound, setSound] = useState<SoundStatus>("idle");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Trimmed track (00:58 → 02:02) lives at public/fun-clip.mp3 — loops forever.
  useEffect(() => {
    const audio = new Audio("/fun-clip.mp3");
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.85;
    audioRef.current = audio;

    const onError = () => setSound("missing");
    audio.addEventListener("error", onError);

    return () => {
      audio.pause();
      audio.removeEventListener("error", onError);
      audio.removeAttribute("src");
      audio.load();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Ditto!";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    if (!started) return;
    const id = window.setInterval(() => {
      setColors((previous) => nextColors(previous));
    }, 1500);
    return () => window.clearInterval(id);
  }, [started]);

  const play = () => {
    const audio = audioRef.current;
    setStarted(true);
    if (!audio) return;

    audio
      .play()
      .then(() => setSound("playing"))
      .catch(() => setSound((current) => (current === "missing" ? current : "blocked")));
  };

  return (
    <main
      className="ditto-page"
      style={{
        backgroundColor: started ? colors.background : "#000",
        "--ditto-border": started ? colors.border : "transparent",
      } as CSSProperties}
    >
      {started && <div className="ditto-glow" aria-hidden="true" />}

      {!started ? (
        <button className="ditto-trust-button" type="button" onClick={play}>
          Trust me
        </button>
      ) : (
        <>
          <section className="ditto-frame" aria-label="Dancing Ditto">
            <DancingDitto />
          </section>

          {sound === "blocked" && (
            <button className="ditto-sound-button" type="button" onClick={play}>
              ♪ Tap for sound
            </button>
          )}

          {sound === "missing" && (
            <p className="ditto-sound-hint">
              Couldn’t load <code>/fun-clip.mp3</code> — put your clip in{" "}
              <code>public/fun-clip.mp3</code>
            </p>
          )}
        </>
      )}
    </main>
  );
}
