import { useEffect, useRef } from "react";

/**
 * The exact Ditto sprite from matias.me/nsfw: one 132x29 PNG holding four
 * 33x29 frames. We redraw the sprite sheet into a tiny canvas so every
 * frame is sampled 1:1 (no smoothing), then CSS scales it up pixelated.
 */
const FRAME_WIDTH = 33;
const FRAME_HEIGHT = 29;
const FRAME_COUNT = 4;
const FRAME_DURATION_MS = 85; // same cadence as the original page

export default function DancingDitto() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    ctx.imageSmoothingEnabled = false;

    const sprite = new Image();
    sprite.src = "/ditto.png";

    let frame = 0;
    let interval = 0;

    const render = () => {
      ctx.clearRect(0, 0, FRAME_WIDTH, FRAME_HEIGHT);
      ctx.drawImage(
        sprite,
        frame * FRAME_WIDTH,
        0,
        FRAME_WIDTH,
        FRAME_HEIGHT,
        0,
        0,
        FRAME_WIDTH,
        FRAME_HEIGHT,
      );
      frame = (frame + 1) % FRAME_COUNT;
    };

    const start = () => {
      render();
      interval = window.setInterval(render, FRAME_DURATION_MS);
    };

    if (sprite.complete) start();
    else sprite.onload = start;

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="ditto-dance">
      <canvas
        ref={canvasRef}
        data-ditto-center="true"
        width={FRAME_WIDTH}
        height={FRAME_HEIGHT}
        aria-label="Pixelated purple Ditto dancing"
        className="dancing-ditto"
      />
    </div>
  );
}
