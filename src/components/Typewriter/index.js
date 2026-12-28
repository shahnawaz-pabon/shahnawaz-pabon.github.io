import React, { useEffect, useState } from "react";

import "./typewriter.css";

/**
 * Types and deletes through a list of role titles.
 *
 * Replaces `typed.js`: the effect is a single timeout chain, so there is no
 * extra dependency, it stops cleanly on unmount, and it honours
 * `prefers-reduced-motion` by settling on the first title instead of animating.
 *
 * The speeds are deliberately unhurried. At the original 65ms per character the
 * longest title was on screen for under three seconds and arrived faster than
 * it could comfortably be read, so the point of the sentence was lost. 100ms
 * types ten characters a second, and a completed title stays for two seconds
 * before it is deleted.
 */
export default function Typewriter({
  strings,
  typeSpeed = 100,
  deleteSpeed = 42,
  holdTime = 2000,
}) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isReduced, setIsReduced] = useState(false);

  useEffect(() => {
    setIsReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (isReduced || strings.length === 0) return undefined;

    const current = strings[index % strings.length];
    const isComplete = text === current;
    const isEmpty = text === "";

    let delay = isDeleting ? deleteSpeed : typeSpeed;
    // `isDeleting` is already true here: it is set with the last character.
    if (isComplete) delay = holdTime;
    if (isEmpty && isDeleting) delay = typeSpeed / 2;

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setIsDeleting(true);
        return;
      }

      const next = current.slice(0, text.length - 1);
      setText(next);
      if (next === "") {
        setIsDeleting(false);
        setIndex((value) => value + 1);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [
    text,
    isDeleting,
    index,
    strings,
    typeSpeed,
    deleteSpeed,
    holdTime,
    isReduced,
  ]);

  const visible = isReduced ? (strings[0] ?? "") : text;

  /**
   * The longest title, used purely to reserve space. The typewriter grows and
   * shrinks by design, so on a narrow screen a long title wraps to a second
   * line and the text below it jumps while the title is typed and deleted.
   * An invisible copy of the longest title holds that height steady.
   */
  const longest = strings.reduce(
    (longestSoFar, next) =>
      next.length > longestSoFar.length ? next : longestSoFar,
    "",
  );

  return (
    <span className="typewriter">
      <span aria-hidden="true" className="typewriter__sizer">
        {longest}
      </span>

      <span className="typewriter__line">
        {/* The animation is decorative; assistive tech gets the stable title
            below rather than every intermediate frame. */}
        <span aria-hidden="true">{visible}</span>
        <span aria-hidden="true" className="typewriter__caret" />
      </span>

      <span className="visually-hidden">{strings[0]}</span>
    </span>
  );
}
