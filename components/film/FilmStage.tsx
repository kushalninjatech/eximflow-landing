"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { filmDescription, shots } from "@/content/film";
import { FilmEngine, applyStatic } from "@/lib/film/engine";
import { Arrival } from "./overlays/Arrival";
import { Clouds } from "./overlays/Clouds";
import { Documents } from "./overlays/Documents";
import { Port } from "./overlays/Port";
import { Sail } from "./overlays/Sail";
import { Sunrise } from "./overlays/Sunrise";

const OVERLAYS = [Sunrise, Documents, Port, Sail, Clouds, Arrival];
const PHONE_MEDIA = "(orientation: portrait) and (max-width: 900px)";

const sum = (k: "desktop" | "phone") => shots.reduce((a, s) => a + s.scrollVh[k], 0);

function Poster({ file, suffix = "", priority = false, className = "" }: { file: string; suffix?: string; priority?: boolean; className?: string }) {
  const b = `/posters/${file}`;
  return (
    <picture className={className}>
      <source media={PHONE_MEDIA} type="image/avif" srcSet={`${b}-phone${suffix}.avif`} />
      <source media={PHONE_MEDIA} type="image/webp" srcSet={`${b}-phone${suffix}.webp`} />
      <source type="image/avif" srcSet={`${b}-desktop${suffix}.avif`} />
      <img
        src={`${b}-desktop${suffix}.webp`}
        alt=""
        aria-hidden
        className="absolute inset-0 size-full object-cover"
        fetchPriority={priority ? "high" : undefined}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
      />
    </picture>
  );
}

export function FilmStage() {
  const [mode, setMode] = useState<"film" | "static">("film");
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const posterRef = useRef<HTMLDivElement>(null);
  const navyRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only media query decides the mode after hydration
    setMode(mq.matches ? "static" : "film");
    const onChange = () => setMode(mq.matches ? "static" : "film");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const layers = layerRefs.current.filter(Boolean) as HTMLDivElement[];
    if (mode === "static") {
      layers.forEach((l, i) => applyStatic(l, shots[i].staticP));
      return;
    }
    const { current: section } = sectionRef;
    const { current: stage } = stageRef;
    const { current: canvas } = canvasRef;
    const { current: poster } = posterRef;
    const { current: navy } = navyRef;
    if (!section || !stage || !canvas || !poster || !navy) return;
    const engine = new FilmEngine(
      { section, stage, canvas, poster, navy, layers },
      shots.map((s) => ({
        lengths: s.scrollVh,
        fadeOutToNavy: !!s.fadeOutToNavy,
        jumpP: s.jumpP,
        toneCells: s.toneCells,
        lightTone: !!s.lightTone,
      })),
    );
    engine.mount();
    return () => engine.destroy();
  }, [mode]);

  const vars = { "--len-desktop": sum("desktop"), "--len-phone": sum("phone") } as CSSProperties;

  if (mode === "static") {
    return (
      <section id="film" ref={sectionRef} data-mode="static" data-header="film" aria-label="EximFlow, shot by shot" className="relative bg-navy-ink" style={vars}>
        {shots.map((s, i) => {
          const O = OVERLAYS[i];
          return (
            <div key={s.key} className="relative h-svh min-h-[560px] overflow-hidden" data-header="film">
              <Poster file={s.file} suffix="-static" priority={i === 0} />
              <div
                ref={(el) => {
                  layerRefs.current[i] = el;
                }}
                data-shot={i}
                className="ov-layer absolute inset-0"
              >
                <O />
              </div>
            </div>
          );
        })}
      </section>
    );
  }

  return (
    <section id="film" ref={sectionRef} data-mode="film" data-header="film" aria-label="EximFlow, the film" className="relative bg-navy-ink" style={vars}>
      <p className="sr-only">{filmDescription}</p>
      <div ref={stageRef} className="sticky top-0 h-lvh w-full overflow-hidden bg-navy-ink">
        <div ref={posterRef} className="absolute inset-0 transition-opacity duration-500">
          <Poster file={shots[0].file} priority />
        </div>
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full" />
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="film-grain" />
        </div>
        <div ref={navyRef} aria-hidden className="pointer-events-none absolute inset-0 bg-navy opacity-0" />
        <div className="absolute inset-x-0 top-0 h-svh">
          {shots.map((s, i) => {
            const O = OVERLAYS[i];
            return (
              <div
                key={s.key}
                ref={(el) => {
                  layerRefs.current[i] = el;
                }}
                data-shot={i}
                className="ov-layer pointer-events-none absolute inset-0"
              >
                <O />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
