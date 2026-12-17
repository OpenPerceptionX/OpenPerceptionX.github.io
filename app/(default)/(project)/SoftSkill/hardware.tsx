"use client";

import Image from "next/image";
import { Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";

const references = {
  structure: {
    name: "Hand anatomy",
    width: 1459,
    height: 628,
    alt: "The human and robotic fingers, the proximal and distal air chambers, and a 65Mn spring-steel sheet.",
  },
  pneumatics: {
    name: "Channel layout",
    width: 1960,
    height: 704,
    alt: "Three boards control nine pump and valve pairs. Air flows from P to A during inflation and from A to R during venting.",
  },
  platform: {
    name: "Camera setup",
    width: 1920,
    height: 445,
    alt: "The PiPER arm with images from the third-person and wrist cameras.",
  },
};

function HardwareReference({ id, children }: { id: keyof typeof references; children?: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  const { name, alt, width, height } = references[id];
  return (
    <>
      <button
        type="button"
        className={id === "structure" ? "ss-diagram" : "ss-reference"}
        aria-label={`Enlarge ${name.toLowerCase()}`}
        aria-description={
          id === "structure"
            ? "Use the left and right arrows to inspect parts. Escape restores the whole figure."
            : undefined
        }
        aria-keyshortcuts={id === "structure" ? "ArrowLeft ArrowRight Escape" : undefined}
        data-figure={id}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        {id === "structure" ? (
          <>
            {children}
            <Maximize2 size={28} aria-hidden="true" />
          </>
        ) : (
          <>
            <Maximize2 size={16} aria-hidden="true" />
            View {name.toLowerCase()}
          </>
        )}
      </button>
      <dialog
        ref={dialog}
        className="ss-viewer ss-blueprint"
        aria-label={name}
        onClose={() => setZoom(false)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <div className="ss-viewer-legend">
            <p>{name}</p>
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
            className="ss-reference-image"
            data-figure={id}
            data-zoom={zoom}
            tabIndex={zoom ? 0 : undefined}
          >
            <Image src={`/SoftSkill/${id}.webp`} alt={alt} width={width} height={height} unoptimized />
          </div>
        </div>
      </dialog>
    </>
  );
}

// Regions use the original 1459 × 628 artwork. The two angled sections share
// a diagonal boundary, so the enlarged plates retain their own leader lines.
const anatomy = [
  {
    title: "Human finger",
    text: "The proximal segment (L₁) corresponds to the phalanx closest to the palm. The distal segment (L₂) spans the middle and distal phalanges.",
    hit: "M-25 -85H397V715H-25Z",
    crop: "M48 55H397V618H23V110H48Z",
    frame: [12, 42, 410, 590],
    lift: "translate(40px,-32px) scale(1.2)",
  },
  {
    title: "Soft robotic hand",
    text: "Each of the four long fingers has two pneumatic chambers. A single chamber bends the thumb, and two servomotors at its base rotate it about perpendicular axes.",
    hit: "M397 -85H770V300L700 345L622 397V715H397Z",
    crop: "M397 10H590V67L578 73L573 82L590 98V222H746V310L692 354L649 400H601V610H397Z",
    frame: [371, -5, 389, 620],
    lift: "translate(0px,-6px) scale(1.16)",
  },
  {
    title: "Two air chambers",
    text: "One chamber bends the finger near the palm and the other bends it near the tip. Separate air lines let the controller adjust the two pressures independently.",
    hit: "M770 -85H1485V252L1034 473L860 397H622L700 345L770 300Z",
    crop: "M696 342H765V196H830V0H1459V265L1034 473L895 430L860 397H696Z",
    frame: [686, -7, 793, 490],
    lift: "translate(-167px,102px) scale(1.34)",
  },
  {
    title: "Spring-steel layer",
    text: "A 0.1 mm sheet of 65Mn spring steel limits stretching along the underside of the chambers. As the chambers inflate, the finger bends towards the sheet.",
    hit: "M622 397H860L1034 473L1485 252V715H622Z",
    crop: "M630 400H870L897 435L1030 476L1383 299H1428V615H630Z",
    frame: [616, 286, 826, 342],
    lift: "translate(-176px,-87px) scale(1.45)",
  },
];

function FingerAnatomy() {
  const [active, setActive] = useState<number | null>(null);
  const touch = useRef(false);

  return (
    <figure
      className="ss-hardware ss-anatomy"
      onBlur={() => setActive(null)}
      onKeyDown={(event) => {
        if ((event.target as HTMLElement).closest("dialog")) return;
        if (event.key === "Escape") setActive(null);
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const step = event.key === "ArrowRight" ? 1 : -1;
        setActive(
          (current) => ((current ?? (step === 1 ? -1 : 0)) + step + anatomy.length) % anatomy.length,
        );
      }}
    >
      <HardwareReference id="structure">
        <svg
          className="ss-finger-plate"
          viewBox="-25 -85 1510 800"
          aria-hidden="true"
          data-inspecting={active !== null}
          onPointerLeave={(event) => {
            if (event.pointerType !== "touch") setActive(null);
          }}
          onPointerCancel={() => setActive(null)}
        >
          <defs>
            <image id="ss-finger-source" href="/SoftSkill/structure.webp" width={1459} height={628} />
            <clipPath id="ss-finger-whole">
              <path d="M46 0H1459V628H0V83H46Z" />
            </clipPath>
            {anatomy.map(({ crop }, i) => (
              <clipPath key={i} id={`ss-finger-crop-${i}`}>
                <path d={crop} />
              </clipPath>
            ))}
          </defs>
          <g pointerEvents="none">
            <use
              href="#ss-finger-source"
              className="ss-finger-original"
              clipPath="url(#ss-finger-whole)"
            />
            {anatomy.map(({ frame: [x, y, width, height], lift }, i) => (
              <g
                key={i}
                className="ss-finger-lift"
                data-current={active === i}
                style={{
                  transformOrigin: `${x + width / 2}px ${y + height / 2}px`,
                  transform: active === i ? lift : undefined,
                }}
              >
                <rect x={x} y={y} width={width} height={height} rx="24" />
                <use href="#ss-finger-source" clipPath={`url(#ss-finger-crop-${i})`} />
              </g>
            ))}
          </g>
          {/* Only the fixed paths receive pointer events. Moving the artwork cannot move a hit area. */}
          {anatomy.map(({ hit }, i) => (
            <path
              key={i}
              className="ss-finger-target"
              fill="transparent"
              d={hit}
              onPointerEnter={(event) => {
                if (event.pointerType !== "touch") setActive(i);
              }}
              onPointerDown={(event) => {
                touch.current = event.pointerType === "touch";
              }}
              onClick={(event) => {
                if (!touch.current) return;
                event.stopPropagation();
                setActive((current) => (current === i ? null : i));
              }}
            />
          ))}
        </svg>
      </HardwareReference>
      <figcaption aria-live="polite" aria-atomic="true">
        <span aria-hidden={active !== null}>
          Two independently pressurized chambers control bending in the proximal and distal segments of
          each long finger. A thin layer of spring steel guides the bend and supports the finger under
          load.
        </span>
        {anatomy.map(({ title, text }, i) => (
          <span key={title} aria-hidden={active !== i}>
            <strong>{title}</strong>
            {text}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

function Pneumatics() {
  const [inflate, setInflate] = useState(true);
  const flow = inflate ? "#2364c2" : "#bc571d";
  const supply = "M154 162H321Q337 162 337 146V107";
  const exhaust = "M337 107V265";
  const chamber = "M337 107H485Q502 107 502 124V162H527";
  const route = inflate ? supply : exhaust;

  return (
    <div className="ss-hardware">
      <div className="ss-lab">
        <div className="ss-lab-switch" role="group" aria-label="Airflow direction">
          <button type="button" aria-pressed={inflate} onClick={() => setInflate(true)}>
            Inflate
          </button>
          <button type="button" aria-pressed={!inflate} onClick={() => setInflate(false)}>
            Vent
          </button>
        </div>
        <svg
          className="ss-circuit"
          viewBox="0 0 660 350"
          role="img"
          aria-label={
            inflate
              ? "Air flows from the pump through ports P and A into the chamber."
              : "Air flows from the chamber through ports A and R into the atmosphere."
          }
        >
          <rect
            x="253"
            y="66"
            width="162"
            height="169"
            rx="20"
            fill="white"
            stroke="#bcccdf"
            strokeWidth="2"
          />
          <g fill="none" strokeLinecap="round" strokeWidth="11" stroke="#c8d4e1">
            <path d={supply} />
            <path d={exhaust} />
            <path d={route} stroke={flow} />
            <path d={chamber} stroke={flow} />
            {/* The chamber line carries air in both directions. The supply and exhaust do not. */}
            <g key={inflate ? "in" : "out"} stroke="white" strokeWidth="3.5" strokeDasharray="5 17">
              <path className="ss-flow" d={route} />
              <path
                className="ss-flow"
                d={chamber}
                style={{ animationDirection: inflate ? "normal" : "reverse" }}
              />
            </g>
          </g>
          <svg x="34" y="132" width="121" height="60" viewBox="1335 181 126 62">
            <image href="/SoftSkill/pneumatics.webp" width="1960" height="704" />
          </svg>
          <rect
            x="527"
            y="91"
            width="86"
            height="131"
            rx="40"
            fill="#fff"
            stroke="#a7b9cf"
            strokeWidth="3"
          />
          <rect
            className="ss-air"
            x="537"
            y="101"
            width="66"
            height="111"
            rx="31"
            fill={flow}
            opacity={inflate ? 0.76 : 0.18}
          />
          <g fill="white" strokeWidth="4">
            <circle cx="253" cy="162" r="9" stroke={inflate ? flow : "#9aabba"} />
            <circle cx="415" cy="107" r="9" stroke={flow} />
            <circle cx="337" cy="235" r="9" stroke={inflate ? "#9aabba" : flow} />
          </g>
          <path d={inflate ? "M434 92l19 15-19 15" : "M466 92l-19 15 19 15"} fill={flow} />
          <path
            d={inflate ? "M322 193l30 30m-30 0 30-30" : "M276 147l30 30m-30 0 30-30"}
            stroke="#8293a6"
            strokeWidth="4"
          />
          <path d="M310 270h54m-44 10h34m-24 10h14" stroke="#647d93" strokeWidth="3" />
          <g textAnchor="middle" fill="#283e59">
            <text x="99" y="117">
              Pump
            </text>
            <text x="99" y="222" fill={inflate ? flow : "#647d93"}>
              {inflate ? "On" : "Off"}
            </text>
            <text x="334" y="48">
              Valve
            </text>
            <text x="337" y="324">
              Atmosphere
            </text>
            <text x="570" y="252">
              Chamber
            </text>
            <text x="253" y="137">
              P
            </text>
            <text x="415" y="147">
              A
            </text>
            <text x="376" y="221">
              R
            </text>
          </g>
        </svg>
        <div className="ss-lab-foot">
          <span>Single pneumatic channel</span>
          <strong style={{ color: flow }}>{inflate ? "P → A" : "A → R"}</strong>
        </div>
      </div>
      <div className="ss-lab-info">
        <h3>{inflate ? "Inflating a chamber" : "Venting a chamber"}</h3>
        <p aria-live="polite">
          {inflate
            ? "With the pump on, the valve directs air from the supply port (P) to the chamber (A). The exhaust port (R) stays closed."
            : "With the pump off, the valve closes the supply port (P). Air flows from the chamber (A) through the exhaust port (R) to the atmosphere."}
        </p>
        <p>
          Three control boards operate nine independent pump–valve pairs in a{" "}
          <span className="whitespace-nowrap">12 × 12 × 10 cm</span> backpack module. Each channel can
          inflate, vent or hold pressure in one chamber.
        </p>
        <HardwareReference id="pneumatics" />
      </div>
    </div>
  );
}

export function HardwarePanel({ id }: { id: keyof typeof references }) {
  if (id === "structure") return <FingerAnatomy />;
  if (id === "pneumatics") return <Pneumatics />;
  return <CameraViews reference={<HardwareReference id={id} />} />;
}

const cameras = [
  {
    name: "Third-person view",
    x: 151,
    explanation: "A RealSense D435i camera captures the target object and the surrounding workspace.",
  },
  {
    name: "Wrist view",
    x: 626,
    explanation:
      "A wrist-mounted fisheye camera has a nominal 180° field of view. It captures the fingers, the object and the area around them.",
  },
];

function CameraViews({ reference }: { reference: ReactNode }) {
  const [active, setActive] = useState(0);
  return (
    <div className="ss-hardware">
      <div className="ss-lab ss-camera-views" role="group" aria-label="Camera viewpoint">
        {cameras.map(({ name, x }, i) => (
          <button type="button" key={name} aria-pressed={i === active} onClick={() => setActive(i)}>
            <svg viewBox={x + " 82 433 322"} aria-hidden="true">
              <image href="/SoftSkill/platform.webp" width={1920} height={445} />
            </svg>
            <span>{name}</span>
          </button>
        ))}
      </div>
      <div className="ss-lab-info">
        <h3>Two views of the workspace</h3>
        <p aria-live="polite">{cameras[active].explanation}</p>
        <p>
          Both cameras capture 640 × 480 RGB images at 30 frames per second. The policy uses both views
          to guide the hand during approach and manipulation.
        </p>
        {reference}
      </div>
    </div>
  );
}
