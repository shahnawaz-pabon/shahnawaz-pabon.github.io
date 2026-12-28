import React, { useEffect, useState } from "react";

import "./ayah-window.css";

const TYPE_SPEED = 70;
const START_DELAY = 500;
/* How long a finished ayah stays before the next one starts. */
const HOLD_TIME = 6000;

/**
 * A code window that types a list of ayahs, one after another.
 *
 * Every ayah stays for a while once it is complete, and visitors can pause the
 * sequence or move on themselves. Pausing completes the current ayah, so it is
 * never left half written. With reduced motion nothing is typed and nothing
 * changes by itself; the Next button still works.
 *
 * The code area is as tall as the longest ayah, so the window keeps its size.
 * Assistive technology gets a plain list of them instead of the typing.
 */
export default function AyahWindow({ ayahs }) {
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isReduced, setIsReduced] = useState(false);

  const { lines, reference } = ayahs[index];
  const rowCount = Math.max(...ayahs.map((ayah) => ayah.lines.length));
  const total = lines.reduce((sum, line) => sum + line.length, 0);
  const visible = isPaused || isReduced ? total : typed;

  useEffect(() => {
    setIsReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const showNext = () => {
    setIndex((value) => (value + 1) % ayahs.length);
    setTyped(0);
  };

  useEffect(() => {
    if (isPaused || isReduced) return undefined;

    let delay = typed === 0 ? START_DELAY : TYPE_SPEED;
    if (typed >= total) delay = HOLD_TIME;

    const timer = window.setTimeout(() => {
      if (typed < total) {
        setTyped(typed + 1);
      } else {
        setIndex((value) => (value + 1) % ayahs.length);
        setTyped(0);
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [typed, total, index, isPaused, isReduced, ayahs.length]);

  const togglePause = () => {
    setTyped(total);
    setIsPaused((value) => !value);
  };

  let offset = 0;

  return (
    <div className="ayah-window" role="group" aria-label="Verses of the Quran">
      <ul className="visually-hidden">
        {ayahs.map((ayah) => (
          <li key={ayah.reference}>
            {ayah.lines.join(" ")} {ayah.reference}
          </li>
        ))}
      </ul>

      <div className="ayah-window__bar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div
        className="ayah-window__code"
        style={{ "--ayah-rows": rowCount }}
        aria-hidden="true"
      >
        {lines.map((text, row) => {
          const start = offset;
          offset += text.length;
          const count = Math.min(Math.max(visible - start, 0), text.length);
          const hasCaret = visible >= start && visible < start + text.length;

          return (
            <div className="ayah-window__row" key={text} data-line={row + 1}>
              <span>
                {text.slice(0, count)}
                {hasCaret && <span className="ayah-window__caret" />}
                <span className="ayah-window__rest">{text.slice(count)}</span>
              </span>
            </div>
          );
        })}
      </div>

      <div className="ayah-window__status">
        <span className="ayah-window__reference" aria-hidden="true">
          {reference}
        </span>
        <span aria-hidden="true">
          {index + 1}/{ayahs.length}
        </span>
        {!isReduced && (
          <button
            type="button"
            className="ayah-window__button"
            aria-label={isPaused ? "Play verses" : "Pause verses"}
            onClick={togglePause}
          >
            {isPaused ? "Play" : "Pause"}
          </button>
        )}
        <button
          type="button"
          className="ayah-window__button"
          aria-label="Next verse"
          onClick={showNext}
        >
          Next
        </button>
      </div>
    </div>
  );
}
