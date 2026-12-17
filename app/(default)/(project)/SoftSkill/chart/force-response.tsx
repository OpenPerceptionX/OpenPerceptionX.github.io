"use client";

import { useId, useRef, useState, type PointerEvent } from "react";

// Data S3. Mean force in N across three fingers at each pressure, rounded to 0.01 N.
const samples = [
  { pressure: 0, active: 0, blocked: 0 },
  { pressure: 100, active: 2.49, blocked: 0.93 },
  { pressure: 150, active: 3.86, blocked: 1.8 },
  { pressure: 200, active: 5.86, blocked: 2.67 },
  { pressure: 250, active: 8.21, blocked: 3.7 },
  { pressure: 300, active: 9.24, blocked: 4.8 },
];

const series = [
  { key: "active", label: "Active output force", color: "#194e89" },
  { key: "blocked", label: "Fingertip blocked force", color: "#ad4816" },
] as const;

const x = (pressure: number) => `${(pressure / 300) * 100}%`;
const y = (force: number) => `${100 - force * 10}%`;
const motion = "motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out";

type Sample = (typeof samples)[number];
type PlotEvent = PointerEvent<SVGSVGElement>;

function nearestSample(event: PlotEvent) {
  const { left, width } = event.currentTarget.getBoundingClientRect();
  const pressure = ((event.clientX - left) / width) * 300;
  // The first interval spans 100 kPa. All other intervals span 50 kPa.
  return samples.reduce((best, next) =>
    Math.abs(next.pressure - pressure) < Math.abs(best.pressure - pressure) ? next : best,
  );
}

export function ForceResponse() {
  const group = useId();
  const [selected, setSelected] = useState(samples[samples.length - 1]);
  const [preview, setPreview] = useState<Sample | null>(null);
  const current = preview ?? selected;
  const drag = useRef<{ id: number; x: number; y: number; active: boolean } | null>(null);

  function select(sample: Sample) {
    setSelected(sample);
    setPreview(null);
  }

  function startDrag(event: PlotEvent) {
    if (!event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const active = event.pointerType === "mouse";
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, active };
    if (active) setPreview(nearestSample(event));
  }

  function inspect(event: PlotEvent) {
    if (!event.isPrimary) return;
    const start = drag.current;
    if (start) {
      if (start.id !== event.pointerId) return;
      // Wait for horizontal intent before updating a touch preview during a scroll.
      if (!start.active) {
        const dx = Math.abs(event.clientX - start.x);
        if (dx < 6 || dx <= Math.abs(event.clientY - start.y)) return;
        start.active = true;
      }
    } else if (event.pointerType !== "mouse" || event.buttons !== 0) {
      return;
    }
    setPreview(nearestSample(event));
  }

  function endDrag(event: PlotEvent) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    drag.current = null;
    const dx = Math.abs(event.clientX - start.x);
    const dy = Math.abs(event.clientY - start.y);
    if (event.type === "pointerup" && (start.active || dy < 6 || dx > dy)) {
      select(nearestSample(event));
    } else {
      setPreview(null);
    }
  }

  return (
    <div className="w-full min-w-0 text-left text-[13px] leading-snug text-[#455566] tabular-nums">
      <div aria-live={preview ? "off" : "polite"} aria-atomic="true">
        <div className="mb-3 flex items-baseline justify-between">
          <span className="font-semibold text-[#194e89]">{current.pressure} kPa</span>
          <span>Mean across fingers (n = 3)</span>
        </div>
        <dl className="grid grid-cols-2 gap-3">
          {series.map(({ key, label, color }) => (
            <div key={key} className="flex flex-col justify-between gap-1">
              <dt className="flex items-center gap-1.5 font-medium text-balance">
                <svg
                  aria-hidden="true"
                  className="shrink-0"
                  width="22"
                  height="12"
                  stroke={color}
                  strokeWidth="2"
                >
                  <line y1="6" x2="22" y2="6" strokeDasharray={key === "active" ? undefined : "5 3"} />
                  <circle cx="11" cy="6" r="3" fill={key === "active" ? color : "white"} />
                </svg>
                {label}
              </dt>
              <dd className="text-3xl font-semibold tracking-tight" style={{ color }}>
                <span
                  key={current.pressure}
                  className="inline-block motion-safe:animate-in motion-safe:fade-in-75 motion-safe:slide-in-from-bottom-[2px] motion-safe:duration-150"
                >
                  {current[key].toFixed(2)}
                </span>{" "}
                <span className="text-base font-medium">N</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <fieldset className="mt-5 min-w-0">
        <legend className="sr-only">Pressure in kilopascals</legend>
        <div className="mb-3 flex items-baseline justify-between">
          <span className="font-medium">Force (N)</span>
          <span className="text-xs [@media(pointer:coarse)]:hidden">
            Hover to inspect · Click to select
          </span>
          <span className="hidden text-xs [@media(pointer:coarse)]:inline">Tap or drag to select</span>
        </div>
        <div className="relative mr-6 ml-7 h-60">
          <svg
            aria-hidden="true"
            className="cursor-crosshair overflow-visible select-none"
            style={{ height: "12rem", width: "100%", touchAction: "pan-y pinch-zoom" }}
            fill="none"
            onPointerEnter={inspect}
            onPointerMove={inspect}
            onPointerLeave={() => {
              if (!drag.current) setPreview(null);
            }}
            onPointerDown={startDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onLostPointerCapture={(event) => {
              if (event.target === event.currentTarget) endDrag(event);
            }}
          >
            <rect width="100%" height="100%" fill="transparent" />
            {[0, 2, 4, 6, 8, 10].map((tick) => (
              <g key={tick}>
                <text
                  x="-10"
                  y={y(tick)}
                  dy=".35em"
                  textAnchor="end"
                  fill="currentColor"
                  pointerEvents="none"
                >
                  {tick}
                </text>
                <line x2="100%" y1={y(tick)} y2={y(tick)} stroke={tick ? "#dce3ea" : "#8796a4"} />
              </g>
            ))}
            <line y2="100%" stroke="#8796a4" />
            {series.map(({ key, color }) => (
              <g key={key} stroke={color} strokeWidth="2.25">
                {samples.slice(1).map((sample, i) => (
                  <line
                    key={sample.pressure}
                    x1={x(samples[i].pressure)}
                    y1={y(samples[i][key])}
                    x2={x(sample.pressure)}
                    y2={y(sample[key])}
                    strokeDasharray={key === "blocked" ? "6 4" : undefined}
                  />
                ))}
                {samples.map((sample) => (
                  <circle
                    key={sample.pressure}
                    cx={x(sample.pressure)}
                    cy={y(sample[key])}
                    r={sample.pressure === 0 && key === "active" ? 5.5 : 3}
                    fill={key === "active" ? color : "white"}
                    strokeWidth="1.8"
                  />
                ))}
              </g>
            ))}
            <g
              className={motion}
              style={{ transform: `translateX(${x(current.pressure)})` }}
              pointerEvents="none"
            >
              <line y2="100%" stroke="#677d92" strokeDasharray="3 4" />
              {series.map(({ key, color }) => (
                <g
                  key={key}
                  className={motion}
                  style={{ transform: `translateY(${y(current[key])})` }}
                >
                  <circle r="10" fill={color} fillOpacity="0.12" />
                  <circle
                    r={current.pressure === 0 && key === "active" ? 8 : 5}
                    stroke={color}
                    strokeWidth="2.5"
                    fill={key === "active" ? color : "white"}
                  />
                </g>
              ))}
            </g>
          </svg>

          {samples.map((sample) => (
            <label
              key={sample.pressure}
              className="absolute bottom-0 flex w-[min(16%,2.5rem)] -translate-x-1/2 cursor-pointer items-end"
              style={{ left: x(sample.pressure) }}
            >
              <input
                className="peer sr-only"
                type="radio"
                name={group}
                value={sample.pressure}
                checked={selected === sample}
                onFocus={() => setPreview(null)}
                onChange={() => select(sample)}
              />
              <span
                data-current={current === sample}
                className="w-full rounded-sm py-2 text-center font-medium delay-0 hover:bg-[#eef3f8] data-[current=true]:bg-[#e4eef9] data-[current=true]:font-bold data-[current=true]:text-[#194e89] peer-checked:underline peer-checked:underline-offset-4 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#194e89] motion-reduce:transition-none"
              >
                {sample.pressure}
              </span>
            </label>
          ))}
        </div>
        <div className="mt-2 text-center font-medium">Pressure (kPa)</div>
      </fieldset>
    </div>
  );
}
