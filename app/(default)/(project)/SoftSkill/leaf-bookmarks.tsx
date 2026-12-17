"use client";

import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useRef, useState } from "react";

const photo = "/SoftSkill/transfer-leaf-set.webp";

// Each row follows a column of the photograph, rotated counterclockwise to put stems below leaves.
// prettier-ignore
const centres = [
  [860, 208], [869, 406], [879, 594], [874, 773], [870, 934], [856, 1126],
  [692, 221], [697, 402], [706, 583], [711, 761], [702, 931], [702, 1122],
  [514, 207], [528, 385], [533, 574], [532, 762], [542, 951], [542, 1126],
  [340, 201], [358, 377], [358, 584], [359, 761], [329, 950], [342, 1134],
  [163, 206], [166, 407], [172, 604], [169, 770], [155, 958], [161, 1140],
];

function Bookmark({ index }: { index: number | null }) {
  const [x, y] = index === null ? [512, 670] : centres[index];
  const [width, height] = index === null ? [1100, 880] : [158, 158];
  return (
    <svg
      className="ss-bookmark"
      viewBox={`${x - width / 2} ${y - height / 2} ${width} ${height}`}
      aria-hidden="true"
    >
      <image href={photo} width="1086" height="1448" transform={`rotate(-90 ${x} ${y})`} />
    </svg>
  );
}

export function LeafBookmarks() {
  const dialog = useRef<HTMLDialogElement>(null);
  const origin = useRef<HTMLButtonElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [focusIndex, setFocusIndex] = useState(0);

  function open(button: HTMLButtonElement, index: number | null) {
    origin.current = button;
    setSelected(index);
    dialog.current?.showModal();
  }

  function move(by: number) {
    setSelected((i) => (i === null ? null : (i + by + centres.length) % centres.length));
  }

  return (
    <div className="ss-bookmarks">
      <div
        className="ss-bookmark-grid"
        role="group"
        aria-label="Leaf bookmarks. Use the arrow keys to browse."
        onKeyDown={(event) => {
          const steps: Record<string, number> = {
            ArrowLeft: -1,
            ArrowRight: 1,
            ArrowUp: -6,
            ArrowDown: 6,
          };
          const step = steps[event.key];
          if (!step) return;
          event.preventDefault();
          const next = (focusIndex + step + centres.length) % centres.length;
          (event.currentTarget.children[next] as HTMLButtonElement).focus();
        }}
      >
        {centres.map(([x, y], i) => (
          <button
            key={`${x}-${y}`}
            type="button"
            tabIndex={focusIndex === i ? 0 : -1}
            aria-label={`Enlarge leaf bookmark ${i + 1} of ${centres.length}`}
            aria-haspopup="dialog"
            onFocus={() => setFocusIndex(i)}
            onClick={(event) => open(event.currentTarget, i)}
          >
            <Bookmark index={i} />
          </button>
        ))}
      </div>
      <button
        className="ss-bookmark-all"
        type="button"
        aria-haspopup="dialog"
        onClick={(event) => open(event.currentTarget, null)}
      >
        <Maximize2 size={15} aria-hidden="true" />
        Enlarge collection
      </button>
      <dialog
        className="ss-viewer ss-bookmark-viewer"
        data-all={selected === null}
        ref={dialog}
        aria-label="Leaf bookmarks"
        onClose={() => origin.current?.focus({ preventScroll: true })}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }}
      >
        <div>
          <button
            type="button"
            className="ss-close"
            aria-label="Close viewer"
            onClick={() => dialog.current?.close()}
          >
            <X size={21} aria-hidden="true" />
          </button>
          <Bookmark index={selected} />
          <div className="ss-viewer-legend">
            <p aria-live="polite" aria-atomic="true">
              {selected === null ? (
                "All 30 leaf bookmarks"
              ) : (
                <>
                  <span>
                    {selected + 1} / {centres.length}
                  </span>{" "}
                  Leaf bookmark
                </>
              )}
            </p>
            {selected !== null && (
              <>
                <button type="button" aria-label="Previous bookmark" onClick={() => move(-1)}>
                  <ChevronLeft aria-hidden="true" size={22} />
                </button>
                <button type="button" aria-label="Next bookmark" onClick={() => move(1)}>
                  <ChevronRight aria-hidden="true" size={22} />
                </button>
              </>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
