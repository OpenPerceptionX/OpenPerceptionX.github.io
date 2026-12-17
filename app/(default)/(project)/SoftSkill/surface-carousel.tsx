"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Camera, Hand } from "lucide-react";
import { environments } from "./experiments";
import { Sequence } from "./gallery";

const views = [
  { id: "external", label: "Third-person view", Icon: Camera },
  { id: "palm", label: "Wrist view", Icon: Hand },
] as const;

const number = (index: number) => String(index + 1).padStart(2, "0");

function Score({ label, count }: { label: string; count: number }) {
  return (
    <div className="ss-score">
      <span>{label}</span>
      <strong>
        {count}
        <small> / 30</small>
      </strong>
      <div aria-hidden="true">
        <span style={{ transform: `scaleX(${count / 30})` }} />
      </div>
    </div>
  );
}

// The first action frame is at 1.50 s in all six H.264 streams.
const actionStart = 1.55;

type SurfaceVideoProps = {
  clip: number;
  name: string;
  active: boolean;
  paused: boolean;
  setPaused: (paused: boolean) => void;
};

function SurfaceVideo({ clip, name, active, paused, setPaused }: SurfaceVideoProps) {
  const src = `https://ik.imagekit.io/ivdu2ebey/${clip}.mp4`;
  const poster = `/SoftSkill/surface-video-${clip}.webp`;
  const video = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [failed, setFailed] = useState(false);
  const shouldPlay = visible && !paused;

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    let inView = false;
    const sync = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.25;
        sync();
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      node.pause();
    };
  }, [failed]);

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    if (!shouldPlay) node.pause();
    else if (node.paused)
      void node.play().catch(() => {
        // If autoplay is restricted, the central player's native controls remain available.
      });
  }, [shouldPlay]);

  useEffect(() => {
    if (video.current && !active) video.current.muted = true;
  }, [active]);

  if (failed) {
    return (
      <>
        <Image
          unoptimized
          src={poster}
          width={960}
          height={540}
          draggable={false}
          className="ss-clip-poster"
          alt={`Grasping on ${name.toLowerCase()}`}
        />
        {active && (
          <a className="ss-clip-launch" href={src} target="_blank" rel="noreferrer">
            <span>
              <ArrowUpRight size={15} aria-hidden="true" /> Open video
            </span>
          </a>
        )}
      </>
    );
  }

  return (
    <video
      ref={video}
      muted
      playsInline
      controls={active}
      preload="none"
      aria-label={`Grasping on ${name.toLowerCase()}`}
      poster={poster}
      src={`${src}?tr=vc-h264#t=${actionStart}`}
      onError={() => setFailed(true)}
      onLoadedMetadata={({ currentTarget: node }) => {
        if (node.currentTime < 1.5) node.currentTime = actionStart;
      }}
      onSeeking={({ currentTarget: node }) => {
        if (node.currentTime < 1.5) node.currentTime = actionStart;
      }}
      onPlay={() => {
        if (active && paused) setPaused(false);
      }}
      onPause={({ currentTarget: node }) => {
        // Only the centre player's manual pause should stop the other visible clips.
        if (active && shouldPlay && node.paused && !node.ended && !node.seeking && !node.error)
          setPaused(true);
      }}
      onEnded={({ currentTarget: node }) => {
        node.currentTime = actionStart;
        if (shouldPlay) void node.play().catch(() => {});
      }}
    />
  );
}

export function SurfaceCarousel() {
  const [viewport, slider] = useEmblaCarousel({
    loop: true,
    align: "center",
    duration: 21,
    watchFocus: false,
    watchDrag: (_, event) => !(event.target as Element).closest("dialog,video"),
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const [index, setIndex] = useState(0);
  const [view, setView] = useState<(typeof views)[number]["id"]>("external");
  const current = environments[index];
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(reduce.matches);
    sync();
    reduce.addEventListener("change", sync);
    return () => reduce.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!slider) return;
    const sync = () => setIndex(slider.selectedScrollSnap());
    sync();
    slider.on("select", sync).on("reInit", sync);
    return () => {
      slider.off("select", sync).off("reInit", sync);
    };
  }, [slider]);

  return (
    <div
      className="ss-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Grasping across six surfaces"
      onKeyDown={(event) => {
        if (
          (event.target as Element).closest("dialog,video") ||
          event.altKey ||
          event.metaKey ||
          event.ctrlKey
        )
          return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        const nav = event.key === "ArrowLeft" ? "prev" : "next";
        if ((event.target as Element).closest(".ss-case")) {
          event.currentTarget
            .querySelector<HTMLButtonElement>(".ss-" + nav)
            ?.focus({ preventScroll: true });
        }
        if (nav === "prev") slider?.scrollPrev();
        else slider?.scrollNext();
      }}
    >
      <div className="ss-carousel-tools">
        <div className="ss-camera" role="group" aria-label="Camera view">
          {views.map(({ id, label, Icon }) => (
            <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>
              <Icon aria-hidden="true" size={16} /> {label}
            </button>
          ))}
        </div>
        <div className="ss-position" role="group" aria-label="Select a surface">
          <span aria-hidden="true">{number(index)}</span>
          {environments.map(({ id, name }, i) => (
            <button
              key={id}
              type="button"
              aria-label={name}
              aria-current={i === index ? "true" : undefined}
              onClick={() => slider?.scrollTo(i)}
            />
          ))}
          <span aria-hidden="true">{number(environments.length - 1)}</span>
        </div>
      </div>

      <div className="ss-stage">
        <button
          type="button"
          className="ss-prev"
          aria-label="Previous experiment"
          onClick={() => slider?.scrollPrev()}
        >
          <ArrowLeft aria-hidden="true" size={21} />
        </button>
        <div className="ss-window" ref={viewport} data-ready={!!slider}>
          <div className="ss-track">
            {environments.map(({ id, name, clip }, i) => {
              const active = i === index;
              const images = views.map(
                ({ id: camera, label }) => [`surface-${id}-${camera}`, `${name} · ${label}`] as const,
              );
              return (
                <div
                  className="ss-case"
                  key={id}
                  data-id={id}
                  data-active={active}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${environments.length}, ${name}`}
                  aria-hidden={!active}
                >
                  <div className="ss-case-body">
                    <div className="ss-case-media" data-view={view} inert={!active}>
                      {view === "external" ? (
                        <SurfaceVideo
                          paused={paused}
                          setPaused={setPaused}
                          clip={clip}
                          name={name}
                          active={active}
                        />
                      ) : (
                        <Sequence frames={images} />
                      )}
                    </div>
                    <span>Surface {number(i)}</span>
                    <h3>{name}</h3>
                    {!active && (
                      <button
                        type="button"
                        tabIndex={-1}
                        aria-label={`Show ${name}`}
                        className="ss-pick"
                        onClick={() => slider?.scrollTo(i)}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <button
          type="button"
          className="ss-next"
          aria-label="Next experiment"
          onClick={() => slider?.scrollNext()}
        >
          <ArrowRight aria-hidden="true" size={21} />
        </button>
      </div>

      <div className="ss-surface-result" aria-live="polite" aria-atomic="true">
        <span className="sr-only">
          {current.name} · {views.find(({ id }) => id === view)?.label}
        </span>
        <Score label="Before adaptation" count={current.before} />
        <div className="ss-corrections">
          <span>
            <strong>{current.corrections}</strong> operator corrections
          </span>
          <ArrowRight size={18} aria-hidden="true" />
        </div>
        <Score label="After adaptation" count={current.after} />
      </div>
    </div>
  );
}
