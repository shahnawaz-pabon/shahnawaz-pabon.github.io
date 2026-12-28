import React, { useEffect, useState } from "react";

import "./ayah-window.css";

const TYPE_SPEED = 100;
const START_DELAY = 500;

/**
 * A code window that types an ayah once, line by line, and then leaves it.
 *
 * It is never deleted or looped, so it can always be read. The untyped rest of
 * each line is in the page but invisible, which holds the window's size steady.
 * Assistive technology gets the whole quote instead of the typing, and reduced
 * motion shows it complete straight away.
 */
export default function AyahWindow({ lines, reference }) {
  const [typed, setTyped] = useState(0);

  const rows = [
    ...lines.map((text) => ({ text, kind: "text" })),
    { text: "", kind: "blank" },
    { text: reference, kind: "reference" },
  ];
  const total = rows.reduce((sum, row) => sum + row.text.length, 0);

  useEffect(() => {
    if (typed >= total) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(total);
      return undefined;
    }

    const timer = window.setTimeout(
      () => setTyped((value) => value + 1),
      typed === 0 ? START_DELAY : TYPE_SPEED,
    );
    return () => window.clearTimeout(timer);
  }, [typed, total]);

  let offset = 0;

  return (
    <figure className="ayah-window">
      <blockquote className="visually-hidden">{lines.join(" ")}</blockquote>
      <figcaption className="visually-hidden">{reference}</figcaption>

      <div aria-hidden="true">
        <div className="ayah-window__bar">
          <span />
          <span />
          <span />
        </div>

        <div className="ayah-window__code">
          {rows.map(({ text, kind }) => {
            const start = offset;
            offset += text.length;
            const count = Math.min(Math.max(typed - start, 0), text.length);
            const hasCaret =
              typed < total &&
              text !== "" &&
              typed >= start &&
              typed < start + text.length;

            return (
              <div
                className={`ayah-window__row ayah-window__row--${kind}`}
                key={`${kind}-${text}`}
              >
                <span>
                  {text.slice(0, count)}
                  {hasCaret && <span className="ayah-window__caret" />}
                  <span className="ayah-window__rest">{text.slice(count)}</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </figure>
  );
}
