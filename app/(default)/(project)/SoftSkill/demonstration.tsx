"use client";

import { useEffect, useRef, useState } from "react";
import { usePanelActive } from "./ui/tabs";

type Props = {
  id?: string;
  src: string;
  fallbackSrc?: string;
  label: string;
  poster: string;
};

export function Demonstration({ id, src, fallbackSrc, label, poster }: Props) {
  const active = usePanelActive();
  const ref = useRef<HTMLVideoElement>(null);
  const manualPause = useRef(false);
  const [attempt, setAttempt] = useState(0);
  const source = [src, fallbackSrc][attempt];

  useEffect(() => {
    const player = ref.current;
    if (!player || !active) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const visible = () => !document.hidden && (inView || document.fullscreenElement === player);
    const sync = () => {
      if (!visible() || reduce.matches || manualPause.current) {
        player.pause();
      } else if (player.paused) {
        player.muted = true;
        // Native controls remain available if the browser blocks autoplay.
        void player.play().catch(() => {});
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.18;
        sync();
      },
      { threshold: 0.18 },
    );
    // A pause caused by leaving the viewport should not disable the next automatic start.
    const onPause = () => {
      if (visible() && !reduce.matches && player.paused && !player.ended && !player.error)
        manualPause.current = true;
    };
    observer.observe(player);
    player.addEventListener("pause", onPause);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      player.removeEventListener("pause", onPause);
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
      player.pause();
    };
  }, [active, source]);

  if (!source) {
    return (
      <div
        id={id}
        className="ss-demo ss-demo-retry"
        style={{ backgroundImage: `linear-gradient(#07162870, #07162899), url("${poster}")` }}
      >
        <button type="button" onClick={() => setAttempt(0)} aria-label={`Retry ${label}`}>
          Retry video
        </button>
        <a href={fallbackSrc ?? src} target="_blank" rel="noreferrer">
          Open original
        </a>
      </div>
    );
  }

  return (
    <video
      id={id}
      key={source}
      ref={ref}
      className="ss-demo"
      aria-label={label}
      controls
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      src={source}
      onError={() => setAttempt(attempt + 1)}
      onPlay={() => {
        manualPause.current = false;
      }}
    />
  );
}
