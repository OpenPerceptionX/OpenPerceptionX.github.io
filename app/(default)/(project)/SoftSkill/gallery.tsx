"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useRef, useState } from "react";

type Frames = readonly (readonly [string, string])[];
const asset = (name: string) => `/SoftSkill/${name}.webp`;

export function Sequence({ frames, grasp }: { frames: Frames; grasp?: string }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState<number | null>(null);

  function move(by: number) {
    setIndex((n) => (n === null ? null : (n + by + frames.length) % frames.length));
  }

  function show(i: number) {
    setIndex(i);
    viewer.current?.showModal();
  }

  return (
    <>
      <div className={grasp ? "ss-grasps" : `ss-frames ss-frames-${frames.length}`}>
        {frames.map(([photo, caption], i) => {
          const alt = grasp ? `${grasp} with ${caption.toLowerCase()}` : caption;
          return (
            <figure key={photo}>
              <button
                className="ss-photo"
                type="button"
                aria-label={`Enlarge image. ${alt}`}
                aria-haspopup="dialog"
                onPointerMove={(event) => {
                  if (event.pointerType !== "mouse") return;
                  const photo = event.currentTarget;
                  const box = photo.getBoundingClientRect();
                  // Keep the point under the cursor in place as the image zooms.
                  photo.style.setProperty(
                    "--ss-pan-x",
                    (0.5 - (event.clientX - box.left) / box.width) * 8 + "%",
                  );
                  photo.style.setProperty(
                    "--ss-pan-y",
                    (0.5 - (event.clientY - box.top) / box.height) * 8 + "%",
                  );
                }}
                onClick={() => show(i)}
              >
                <Image
                  unoptimized
                  src={asset(photo)}
                  alt={alt}
                  width={grasp ? 910 : 880}
                  height={grasp ? 512 : 495}
                />
                <Maximize2 aria-hidden="true" size={16} />
              </button>
              <figcaption>
                {!grasp && <span aria-hidden="true">{String.fromCharCode(65 + i)} </span>}
                {caption}
              </figcaption>
            </figure>
          );
        })}
      </div>

      <dialog
        className="ss-viewer"
        ref={viewer}
        aria-label={grasp || "Experiment images"}
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) viewer.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            move(e.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <div className="ss-viewer-content">
          <button
            className="ss-close"
            type="button"
            aria-label="Close viewer"
            onClick={() => viewer.current?.close()}
          >
            <X aria-hidden="true" size={21} />
          </button>
          <div
            className="ss-slides"
            onTouchStart={(e) => {
              const point = e.touches[0];
              touch.current = e.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
            }}
            onTouchCancel={() => {
              touch.current = null;
            }}
            onTouchEnd={(e) => {
              if (!touch.current) return;
              const dx = e.changedTouches[0].clientX - touch.current.x;
              const dy = e.changedTouches[0].clientY - touch.current.y;
              touch.current = null;
              if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
            }}
          >
            {index !== null &&
              frames.map(([photo, caption], i) => (
                <Image
                  key={photo}
                  unoptimized
                  loading="eager"
                  src={asset(photo)}
                  width={grasp ? 910 : 880}
                  height={grasp ? 512 : 495}
                  alt={caption}
                  aria-hidden={index !== i}
                  draggable={false}
                />
              ))}
          </div>
          <div className="ss-viewer-legend">
            <p aria-live="polite" aria-atomic="true">
              {index !== null && (
                <>
                  <span>
                    {index + 1} / {frames.length}
                  </span>{" "}
                  {frames[index][1]}
                </>
              )}
            </p>
            <button type="button" aria-label="Previous image" onClick={() => move(-1)}>
              <ChevronLeft aria-hidden="true" size={22} />
            </button>
            <button type="button" aria-label="Next image" onClick={() => move(1)}>
              <ChevronRight aria-hidden="true" size={22} />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
