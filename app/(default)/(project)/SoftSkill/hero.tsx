"use client";

import { ChevronLeft, ChevronRight, LayoutGrid, Pause, Play, Scan } from "lucide-react";
import Image from "next/image";
import { type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react";

const teaserPoster = "/SoftSkill/teaser-poster.webp";

// Row-major order of the four quadrants in the source video.
const scenes = ["Grasping", "Rinsing", "Page turning", "Human interaction"] as const;

export function Teaser({ children }: { children: ReactNode }) {
  const [scene, setScene] = useState<number | null>(null);
  const selected = scene !== null;
  const picker = useRef<HTMLDivElement>(null);
  const lastScene = useRef<number | null>(null);
  const back = useRef<HTMLButtonElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const manual = useRef<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const node = video.current;
    if (!node || failed) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      if (!visible || document.hidden || !(manual.current ?? !reduce.matches)) {
        node.pause();
        return;
      }
      // Browsers can decline autoplay. The poster and play control remain available.
      void node.play().catch(() => setPlaying(false));
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.18;
        sync();
      },
      { threshold: 0.18 },
    );
    observer.observe(node);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
      node.pause();
    };
  }, [failed]);

  function toggle() {
    const node = video.current;
    if (!node) return;
    manual.current = node.paused;
    if (node.paused) void node.play().catch(() => setPlaying(false));
    else node.pause();
  }

  useEffect(() => {
    if (selected) back.current?.focus({ preventScroll: true });
    else if (lastScene.current !== null) {
      picker.current?.querySelectorAll("button")[lastScene.current]?.focus({ preventScroll: true });
    }
  }, [selected]);

  function move(by: number) {
    setScene((n) => (n === null ? null : (n + by + scenes.length) % scenes.length));
  }

  function light(event: PointerEvent<HTMLDivElement>) {
    if (selected || event.pointerType !== "mouse") return;
    const stage = event.currentTarget;
    const rect = stage.getBoundingClientRect();
    stage.style.setProperty("--light-x", ((event.clientX - rect.left) / rect.width) * 100 + "%");
    stage.style.setProperty("--light-y", ((event.clientY - rect.top) / rect.height) * 100 + "%");
  }

  return (
    <div
      className="ss-hero-stage"
      data-scene={scene ?? "all"}
      data-playing={playing}
      onPointerMove={light}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty("--light-x");
        e.currentTarget.style.removeProperty("--light-y");
      }}
      onKeyDown={(e) => {
        if (!selected || e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.key === "Escape") setScene(null);
        else if (e.key === "ArrowLeft") move(-1);
        else if (e.key === "ArrowRight") move(1);
        else return;
        e.preventDefault();
      }}
    >
      <div className="ss-film">
        <div className="ss-film-frame">
          {failed ? (
            <Image
              unoptimized
              priority
              className="ss-teaser"
              src={teaserPoster}
              width={1920}
              height={1080}
              alt=""
            />
          ) : (
            <video
              ref={video}
              className="ss-teaser"
              muted
              loop
              playsInline
              aria-hidden="true"
              tabIndex={-1}
              preload="none"
              poster={teaserPoster}
              src="https://ik.imagekit.io/ivdu2ebey/teaser.mp4"
              onPlaying={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onTimeUpdate={({ currentTarget: v }) => {
                if (v.duration && progress.current) {
                  progress.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
                }
              }}
              onError={() => {
                setFailed(true);
                setPlaying(false);
              }}
            />
          )}
        </div>
      </div>
      <div className="ss-cover-art" inert={selected}>
        {children}
      </div>
      {selected ? (
        <div className="ss-scene-tools">
          <span aria-live="polite" aria-atomic="true">
            <span>0{scene + 1}</span> {scenes[scene]}
          </span>
          <button ref={back} className="ss-grid-return" type="button" onClick={() => setScene(null)}>
            <LayoutGrid size={16} aria-hidden="true" /> All views
          </button>
          <button type="button" aria-label="Previous scene" onClick={() => move(-1)}>
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next scene" onClick={() => move(1)}>
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div ref={picker} role="group" aria-label="Enlarge a teaser scene" className="ss-scene-picker">
          {scenes.map((name, i) => (
            <button
              key={name}
              type="button"
              aria-label={`Enlarge scene. ${name}`}
              onClick={() => {
                lastScene.current = i;
                setScene(i);
              }}
            >
              <Scan size={22} aria-hidden="true" strokeWidth={1.5}>
                <path d="M9 12h6m-3-3v6" />
              </Scan>
              <span>{name}</span>
            </button>
          ))}
        </div>
      )}
      {!failed && (
        <button
          className="ss-teaser-toggle"
          type="button"
          aria-label={playing ? "Pause background video" : "Play background video"}
          onClick={toggle}
        >
          {playing ? (
            <Pause size={14} fill="currentColor" aria-hidden="true" />
          ) : (
            <Play size={14} fill="currentColor" aria-hidden="true" />
          )}
          <span aria-hidden="true">
            <span ref={progress} />
          </span>
        </button>
      )}
    </div>
  );
}

export function Hero({ children }: { children: ReactNode }) {
  function follow(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const target = (event.target as Element).closest<HTMLElement>(".ss-metrics a");
    if (!target) return;
    const box = target.getBoundingClientRect();
    target.style.setProperty("--ss-x", ((event.clientX - box.left) / box.width) * 100 + "%");
    target.style.setProperty("--ss-y", ((event.clientY - box.top) / box.height) * 100 + "%");
  }

  return (
    <header className="ss-hero" id="softskill" onPointerMove={follow}>
      {children}
    </header>
  );
}
