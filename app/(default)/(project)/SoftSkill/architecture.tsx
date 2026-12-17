"use client";

import Image from "next/image";
import { Maximize2, RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";
import { useRef, useState } from "react";

// Coordinates follow the single slide in overview.pptx at 1116 × 1253.
// The main arrow goes up from data collection to results. Each actor has its own replay loop.
const regions = [
  // x, y, width, height, reveal time (ms)
  [0, 826, 315, 427, 0],
  [316, 895, 353, 358, 190],
  [670, 895, 446, 358, 400],
  [145, 574, 199, 206, 700],
  [345, 445, 200, 123, 940],
  [548, 450, 75, 112, 1190],
  [624, 446, 121, 122, 1410],
  [746, 464, 179, 86, 1640],
  [927, 448, 181, 115, 1970],
  [344, 568, 723, 46, 2260],
  ...[0, 1, 2].flatMap((i) => [
    [361 + 257 * i, 638, 187, 59, 2680 + 935 * i],
    [362 + 257 * i, 708, 193, 108, 2870 + 935 * i],
    [358 + 257 * i, 817, 190, 73, 3030 + 935 * i],
    ...(i < 2 ? [[548 + 257 * i, 638, 76, 59, 3380 + 935 * i]] : []),
  ]),
  [10, 4, 590, 438, 5590],
  [601, 4, 505, 438, 6000],
];

const routes: [string, number, number][] = [
  ["M310 847V767", 470, 240],
  ["M310 594V531Q310 514 329 514H353", 690, 300],
  ["M554 520H618", 1160, 300],
  ["M747 507H918 M773 540H918", 1620, 390],
  ["M685 553V568", 2080, 200],
  ["M1081 560V611Q1081 622 1068 622H478V635", 2110, 570],
  ["M348 590H1045", 2260, 400],
  ...[0, 1, 2].flatMap((i): [string, number, number][] => {
    const x = 458 + 257 * i;
    const t = 2500 + i * 935;
    return [
      [`M${x - 20} 610V635`, t, 190],
      [`M${x} 694V708`, t + 240, 165],
      [`M${x} 817V849`, t + 400, 190],
      [`M${x + 89} 869h26q11 0 11-11V715q0-10-11-10h-51l-6-8`, t + 595, 330],
      ...(i < 2 ? [[`M${x + 85} 667h83`, t + 870, 245] as [string, number, number]] : []),
    ];
  }),
  ["M86 827V461", 5160, 510],
  ["M645 401L677 257L802 181L958 175L1029 114", 6140, 650],
];

function OverviewFigure({ replay = 0 }: { replay?: number }) {
  return (
    <span className="ss-overview-figure">
      <Image
        unoptimized
        src="/SoftSkill/overview-method.webp"
        width={3348}
        height={3758}
        alt="SoftSkill workflow. A VLA policy predicts reference actions. A temporal predictor selects separate policies for opening the cover, sliding the bookmark off the page and turning one sheet. The top panels show generalization and grasping success."
      />
      <svg key={replay} viewBox="0 0 1116 1253" preserveAspectRatio="none" aria-hidden="true">
        {regions.map(([x, y, width, height, ms]) => (
          <g key={ms} style={{ animationDelay: ms + "ms" }}>
            <rect className="ss-veil" x={x} y={y} width={width} height={height} />
            <rect
              className="ss-emphasis"
              x={x + 3}
              y={y + 3}
              width={width - 6}
              height={height - 6}
              rx="10"
            />
          </g>
        ))}
        {routes.map(([d, ms, duration]) => (
          <path
            key={d}
            d={d}
            pathLength="1"
            style={{ animationDelay: ms + "ms", animationDuration: duration + "ms" }}
          />
        ))}
      </svg>
    </span>
  );
}

export function Architecture() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  const [replay, setReplay] = useState(0);
  return (
    <div className="ss-architecture">
      <button
        type="button"
        className="ss-overview-open"
        aria-label="Enlarge SoftSkill architecture"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <OverviewFigure />
        <Maximize2 size={18} aria-hidden="true" />
      </button>
      <dialog
        ref={dialog}
        className="ss-viewer ss-method-viewer"
        aria-label="SoftSkill architecture"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onClose={() => {
          setZoom(false);
          setReplay(0);
        }}
      >
        <div>
          <div className="ss-viewer-legend">
            <p>SoftSkill architecture</p>
            <button
              type="button"
              className="ss-trace"
              aria-label="Replay workflow"
              title="Replay workflow"
              onClick={() => setReplay((n) => n + 1)}
            >
              <RotateCcw size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={zoom ? "Fit diagram" : "Zoom in"}
              onClick={() => setZoom(!zoom)}
            >
              {zoom ? (
                <ZoomOut aria-hidden="true" size={19} />
              ) : (
                <ZoomIn aria-hidden="true" size={19} />
              )}
            </button>
            <button type="button" aria-label="Close diagram" onClick={() => dialog.current?.close()}>
              <X aria-hidden="true" size={21} />
            </button>
          </div>
          <div
            className="ss-map-scroll"
            data-zoom={zoom}
            data-play={replay > 0}
            tabIndex={zoom ? 0 : undefined}
          >
            <OverviewFigure replay={replay} />
          </div>
        </div>
      </dialog>
    </div>
  );
}
