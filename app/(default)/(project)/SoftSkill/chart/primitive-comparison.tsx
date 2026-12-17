"use client";

import { useEffect, useRef, useState } from "react";

// Figure 3f compares control interfaces. Grasping here is the multi-object test,
// separate from the single-object adaptation curve in Real-world experiments.
const trials = 30;
const groups = [
  { task: "Multi-object grasping", demos: 100, joint: 0, primitive: 13 },
  { task: "Multi-object grasping", demos: 360, joint: 13, primitive: 26 },
  { task: "Page turning", demos: 100, joint: 19, primitive: 24 },
];
const rate = (wins: number) => Number(((wins / trials) * 100).toFixed(1)) + "%";

function playBars(plot: HTMLElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  plot.querySelectorAll<HTMLElement>(".ss-control-bar").forEach((bar, i) => {
    const delay = i * 80;
    const label = bar.querySelector("span")!;
    bar.animate([{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], {
      duration: 680,
      delay,
      easing: "cubic-bezier(.22,.8,.25,1)",
      fill: "backwards",
    });
    label.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 240,
      delay: delay + 380,
      fill: "backwards",
    });
  });
}

export function PrimitiveComparison() {
  const plot = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const index = preview ?? selected;
  const group = index === null ? null : groups[index];

  useEffect(() => {
    const node = plot.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Keep the complete chart readable if observation or animation is unavailable.
    if (!("IntersectionObserver" in window) || !node.animate) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        playBars(node);
      },
      { rootMargin: "0px 0px 16px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function reset() {
    setPreview(null);
    setSelected(null);
  }

  return (
    <figure className="ss-controls-chart" aria-label="Success rates by control method">
      <div className="ss-control-heading">
        <strong>Success rate</strong>
        <span className="ss-control-key">Joint-by-joint</span>
        <span className="ss-control-key">Primitive</span>
      </div>
      <div className="ss-control-plot" ref={plot}>
        <div className="ss-control-axis" aria-hidden="true">
          {[100, 75, 50, 25, 0].map((tick) => (
            <span key={tick}>{tick}%</span>
          ))}
        </div>
        <div
          className="ss-control-pairs"
          role="group"
          aria-label="Compare training sets"
          onKeyDown={(event) => {
            if (event.key === "Escape") reset();
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            const buttons = Array.from(event.currentTarget.querySelectorAll("button"));
            const step = event.key === "ArrowRight" ? 1 : -1;
            const next =
              (buttons.indexOf(event.target as HTMLButtonElement) + step + buttons.length) %
              buttons.length;
            buttons[next].focus();
          }}
        >
          {groups.map(({ task, demos, joint, primitive }, i) => (
            <button
              type="button"
              className="ss-control-pair"
              key={task + demos}
              data-highlight={index === i}
              aria-pressed={selected === i}
              aria-label={`${task}, ${demos} demonstrations. Joint-by-joint ${joint} of 30 (${rate(joint)}). Primitive ${primitive} of 30 (${rate(primitive)}).`}
              onPointerEnter={(event) => {
                if (event.pointerType !== "touch") setPreview(i);
              }}
              onPointerLeave={() => setPreview(null)}
              onFocus={(event) => {
                if (event.currentTarget.matches(":focus-visible")) setPreview(i);
              }}
              onBlur={() => setPreview(null)}
              onClick={() => {
                setSelected(selected === i ? null : i);
                setPreview(null);
              }}
            >
              {[joint, primitive].map((wins, j) => (
                <span className="ss-control-bar" key={j} style={{ height: rate(wins) }}>
                  <span>{rate(wins)}</span>
                </span>
              ))}
              <span className="ss-control-demos">{demos} demos</span>
            </button>
          ))}
        </div>
      </div>
      <div className="ss-control-task" aria-hidden="true">
        <span>Grasping</span>
        <span>Page turning</span>
      </div>
      <figcaption>
        {group ? (
          <span className="ss-control-count">
            <span className="ss-control-key">
              {group.joint}/{trials}
            </span>
            <span className="ss-control-key">
              {group.primitive}/{trials}
            </span>
            <strong>+{group.primitive - group.joint} successes</strong>
          </span>
        ) : (
          <span>30 trials per setting</span>
        )}
      </figcaption>
    </figure>
  );
}
