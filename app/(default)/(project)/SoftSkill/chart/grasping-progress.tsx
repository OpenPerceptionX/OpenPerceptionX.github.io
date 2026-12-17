"use client";

import { useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";

// Trial counts from experiment.pptx. The last stage adds online data to the 100-demo policy.
const points = [
  { x: 35, demos: 0, wins: 0, label: "0" },
  { x: 66, demos: 10, wins: 15, label: "10" },
  { x: 189, demos: 50, wins: 23, label: "50" },
  { x: 320, demos: 100, wins: 25, label: "100" },
  { x: 395, demos: 100, wins: 30, label: "+23" },
].map(({ x, demos, wins, label }) => ({
  x,
  label,
  wins,
  y: 344 - (254 * wins) / 30,
  rate: Number(((wins * 100) / 30).toFixed(1)) + "%",
  stage: `${demos} demonstrations` + (label.startsWith("+") ? " + 23 online clips" : ""),
}));

// Header ribbons, artwork and data areas share three fixed pointer targets.
// Keep these paths stationary as the visible layers lift under the pointer.
const regions = [
  {
    name: ["Mechanical", "compliance"],
    first: 0,
    last: 1,
    fill: "#e1eed2",
    ink: "#396320",
    accent: "#527b31",
    x: 78,
    ribbon: "M14 14H133L141 49H23Z",
    hit: "M0 0H142V55H130V184L66 218V383H0Z",
    detail: "10 demonstrations · 15/30 successful grasps",
  },
  {
    name: ["Diminishing", "VLA gains"],
    first: 1,
    last: 3,
    fill: "#d4e2f2",
    ink: "#30597f",
    accent: "#245787",
    x: 218,
    ribbon: "M137 14H292L300 32L292 49H145Z",
    hit: "M142 0H300V55H320V383H66V218L130 184V55H142Z",
    detail: "50 → 100 demonstrations · 76.7% → 83.3%",
  },
  {
    name: ["RL", "refinement"],
    first: 3,
    last: 4,
    fill: "#f2dfe4",
    ink: "#a13652",
    accent: "#aa3956",
    x: 358,
    ribbon: "M296 14H414L423 32L414 49H296L304 32Z",
    hit: "M300 0H438V383H320V55H300Z",
    detail: "23 online clips · 83.3% → 100%",
  },
];

type Target = { kind: "point" | "region"; index: number };
const initial: Target = { kind: "point", index: points.length - 1 };

export function GraspingProgress() {
  const [selection, setSelection] = useState<Target>(initial);
  const [preview, setPreview] = useState<Target | null>(null);
  const shown = preview ?? selection;
  const region = shown.kind === "region" ? regions[shown.index] : null;
  const point = points[region?.last ?? shown.index];
  // A shared endpoint describes the stage just completed.
  const phase = region ? shown.index : regions.findIndex((r) => shown.index <= r.last);
  const active = preview ? phase : -1;
  const accent = regions[active]?.accent;

  function controls(kind: Target["kind"], index: number) {
    const target = { kind, index };
    const select = () => {
      setPreview(target);
      setSelection(target);
    };
    return {
      role: "button",
      tabIndex: 0,
      "data-target": kind,
      "aria-pressed": selection.kind === kind && selection.index === index,
      onPointerEnter: (event: PointerEvent<SVGGElement>) => {
        if (event.pointerType !== "touch") setPreview(target);
      },
      onClick: select,
      onFocus: () => setPreview(target),
      onBlur: () => setPreview(null),
      onKeyDown: (event: KeyboardEvent<SVGGElement>) => {
        if (event.key === "Escape") {
          setSelection(initial);
          setPreview(null);
        }
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          select();
        }
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const group = event.currentTarget.ownerSVGElement!.querySelectorAll<SVGGElement>(
          `[data-target="${kind}"]`,
        );
        const next = (index + (event.key === "ArrowRight" ? 1 : -1) + group.length) % group.length;
        group[next].focus({ preventScroll: true });
        setSelection({ kind, index: next });
      },
    };
  }

  return (
    <figure className="ss-progress" aria-labelledby="ss-progress-title">
      <div className="ss-progress-intro">
        <h3 id="ss-progress-title">How training affects grasping success</h3>
        <p>
          Grasping success rose from 50% with 10 demonstrations to 76.7% with 50. Doubling the number
          of demonstrations to 100 raised it to 83.3%. After learning from 23 additional online
          interaction clips, SoftSkill grasped all 15 familiar objects and all 15 unseen objects.
        </p>
      </div>
      <svg
        className="ss-progress-graph"
        viewBox="0 0 438 383"
        role="group"
        aria-label="Grasp success. Explore a training stage or select a point for its trial count."
        data-active={active}
        onPointerLeave={(event) => {
          if (event.pointerType !== "touch") setPreview(null);
        }}
        onPointerCancel={() => setPreview(null)}
      >
        {regions.map(({ first, last, fill, ink, name, x, ribbon, detail, hit, accent }, i) => {
          const path = points
            .slice(first, last + 1)
            .map(({ x, y }) => `${x},${y}`)
            .join(" ");
          return (
            <g
              key={first}
              className="ss-progress-region"
              style={{ "--phase": accent } as CSSProperties}
              {...controls("region", i)}
              aria-label={`${name.join(" ")}, ${detail}`}
              data-lit={active === i}
              data-muted={active !== -1 && active !== i}
            >
              <g className="ss-phase-header" pointerEvents="none">
                <path d={ribbon} fill={fill} />
                <text x={x} y="28" fill={ink}>
                  {name[0]}
                  <tspan x={x} dy="16">
                    {name[1]}
                  </tspan>
                </text>
              </g>
              <g pointerEvents="none">
                <polygon
                  className="ss-phase-fill"
                  points={`${points[first].x},344 ${path} ${points[last].x},344`}
                  fill={fill}
                />
                <polyline
                  className="ss-phase-line"
                  points={path}
                  fill="none"
                  stroke={i === 2 ? "#b54a65" : "#36628c"}
                  strokeWidth="3.3"
                  strokeLinejoin="round"
                />
              </g>
              <path d={hit} fill="transparent" />
            </g>
          );
        })}
        <g aria-hidden="true" pointerEvents="none">
          <text x="22" y="78" fontSize="19" fill="#183954" textAnchor="start">
            Grasp success
          </text>
          <g className="ss-progress-hand" data-lit={active === 0} data-muted={active > 0}>
            <image href="/SoftSkill/progress-hand.webp" x="31" y="87" width="70" height="90" />
            <text x="66" y="193" fontSize="15" fill="#396320">
              Soft hand
            </text>
          </g>
          <g
            className="ss-progress-demos"
            data-lit={active === 1}
            data-muted={active === 0 || active === 2}
          >
            <text x="254.5" y="81" fill="#30597f">
              2× demos
            </text>
            <path d="M190 93H319" stroke="#7190ad" strokeWidth="1.7" />
            <path d="M189 93l11 -4v8Z M320 93l-11 -4v8Z" fill="#7190ad" />
          </g>
          <path d="M35 344H395" stroke="#a1b7cc" strokeWidth="1.6" />
          <path
            d="M66 218V344 M189 96V344 M320 96V344"
            stroke="#9bb7d2"
            strokeDasharray="7 6"
            strokeWidth="1.7"
          />
          <path d="M395 91V344" stroke="#d099aa" strokeDasharray="7 6" strokeWidth="1.7" />
          <clipPath id="ss-scene-clip">
            <rect x="171" y="165" width="208" height="171" rx="13" />
          </clipPath>
          <g className="ss-progress-scene" data-lit={active > 0} data-muted={active === 0}>
            <image
              href="/SoftSkill/progress-scene.webp"
              x="171"
              y="118"
              width="208"
              height="277.33"
              clipPath="url(#ss-scene-clip)"
            />
          </g>
        </g>

        {points.map(({ x, y, wins, rate, label, stage }, i) => {
          const online = i === points.length - 1;
          const lit = active !== -1 && i >= regions[active].first && i <= regions[active].last;
          return (
            <g
              key={label}
              {...controls("point", i)}
              className="ss-progress-point"
              fill={lit ? accent : online ? "#af3f5c" : "#2f567d"}
              data-current={point.label === label}
              data-muted={active !== -1 && !lit}
              aria-label={`${stage}, ${wins} of 30 grasps, ${rate} success`}
            >
              <circle cx={x} cy={y} r="14" className="ss-point-halo" />
              <circle cx={x} cy={y} r={online || i === 1 ? 7 : 5.4} stroke="white" strokeWidth="1.3" />
              {i !== 0 && (
                <text
                  x={i === 1 ? 104 : x}
                  y={y + (i === 1 ? 7 : i === 3 ? 26 : -17)}
                  fontSize={i === 1 || online ? 20 : 16}
                >
                  {rate}
                </text>
              )}
              <text x={x} y="366">
                {label}
              </text>
              <circle cx={x} cy={y} r="27" fill="transparent" />
            </g>
          );
        })}
      </svg>
      <figcaption style={{ borderColor: accent }}>
        <strong style={{ color: accent }}>{region ? region.name.join(" ") : point.stage}</strong>
        <span>{region ? region.detail : `${point.wins}/30 successful grasps · ${point.rate}`}</span>
      </figcaption>
    </figure>
  );
}
