/**
 * Evolty / Mira Grid: supplied pre-rendered ASCII station rotation, presented
 * in Evolty emerald with a quiet terminal glow inside the hero canvas.
 */
import { useEffect, useRef, useState } from "react";

type FramePayload = {
  frames: string[];
};

const FRAMES_URL = "/assets/ascii/ascii-station-frames-evolty.json";
const FPS = 16;

export function AsciiChargingStation() {
  const [frames, setFrames] = useState<string[]>([]);
  const outputRef = useRef<HTMLPreElement>(null);
  const indexRef = useRef(0);

  useEffect(() => {
    let cancelled = false;

    fetch(FRAMES_URL)
      .then((response) => {
        if (!response.ok) throw new Error("ASCII station frames could not be loaded");
        return response.json() as Promise<FramePayload>;
      })
      .then((payload) => {
        if (!cancelled) setFrames(payload.frames);
      })
      .catch(() => {
        if (!cancelled) setFrames([]);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!frames.length || !outputRef.current) return;

    const output = outputRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationFrame = 0;
    let lastFrameAt = 0;

    output.textContent = frames[0];

    if (reducedMotion) return;

    const animate = (timestamp: number) => {
      if (timestamp - lastFrameAt >= 1000 / FPS) {
        indexRef.current = (indexRef.current + 1) % frames.length;
        output.textContent = frames[indexRef.current];
        lastFrameAt = timestamp;
      }
      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [frames]);

  return (
    <div className="grid h-full w-full place-items-center overflow-hidden p-2" aria-hidden="true">
      <pre
        ref={outputRef}
        className="w-max select-none whitespace-pre font-mono text-[3.4px] leading-[.98] text-emerald-300 drop-shadow-[0_0_7px_rgba(52,211,153,.55)] sm:text-[4.6px] lg:text-[6.6px]"
      >
        {frames[0] ?? ""}
      </pre>
    </div>
  );
}
