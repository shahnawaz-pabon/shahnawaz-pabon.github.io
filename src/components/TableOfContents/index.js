import React, { useEffect, useRef, useState } from "react";

import "./toc.css";

/** Emoji that decorate a heading are noise in a list of links. */
const LEADING_EMOJI = />(?:\p{Extended_Pictographic}[\u{FE0F}\u{200D}]*\s*)+/gu;

/** How far below the top of the window a heading counts as reached, in px. */
const READING_LINE = 140;

/** The track's distance from the left for main sections and sub-sections. */
const TRACK_X = [2, 15];

/** Half the height of a bend, and how far the snake trails behind, in px. */
const BEND = 9;
const TAIL = 26;

/**
 * Draws the track beside the links: straight along each link, with a bend
 * wherever the indentation changes. `spans` holds where each link starts and
 * ends, measured along the track.
 */
const buildTrack = (body, links) => {
  const measure = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "path",
  );
  const origin = body.getBoundingClientRect().top;
  const rows = links.map((link) => {
    const box = link.getBoundingClientRect();
    const isNested = Boolean(link.closest("ul ul"));
    return {
      x: TRACK_X[isNested ? 1 : 0],
      top: box.top - origin,
      bottom: box.bottom - origin,
    };
  });
  let d = "";
  const lengthSoFar = () => {
    measure.setAttribute("d", d);
    return measure.getTotalLength();
  };

  const spans = rows.map(({ x, top, bottom }, index) => {
    const previous = rows[index - 1];
    const next = rows[index + 1];
    const from = previous && previous.x !== x ? top + BEND : top;
    const to = next && next.x !== x ? bottom - BEND : bottom;

    if (!previous) d = `M${x} ${from}`;
    else if (previous.x === x) d += `V${from}`;
    else d += `C${previous.x} ${top} ${x} ${top} ${x} ${from}`;

    const start = lengthSoFar();
    d += `V${to}`;
    return { start, end: lengthSoFar() };
  });

  return { d, spans, total: lengthSoFar() };
};

/**
 * The table of contents that `gatsby-transformer-remark` generates from the
 * post's headings: a card with the main sections on small screens, and a rail
 * beside the article, with every section, on wide ones.
 *
 * It marks the section being read. On wide screens a line also glides along the
 * track to that section, bending with the indentation like a snake. The links
 * are inside `dangerouslySetInnerHTML`, so React does not track the attribute
 * set here.
 */
export default function TableOfContents({ html, label = "On this page" }) {
  const navRef = useRef(null);
  const bodyRef = useRef(null);
  const [track, setTrack] = useState(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const nav = navRef.current;
    const body = bodyRef.current;
    if (!nav || !body) return undefined;

    const sections = [...nav.querySelectorAll('a[href*="#"]')]
      .map((link) => ({
        link,
        heading: document.getElementById(
          decodeURIComponent(link.hash.slice(1)),
        ),
      }))
      .filter(({ heading }) => heading);
    let current = null;
    let frame = 0;

    const update = () => {
      frame = 0;
      const reached = sections.filter(
        ({ heading }) => heading.getBoundingClientRect().top <= READING_LINE,
      );
      const link = reached[reached.length - 1]?.link ?? null;
      if (link === current) return;

      current?.removeAttribute("aria-current");
      link?.setAttribute("aria-current", "location");
      current = link;
      setActive(reached.length - 1);

      // Keeps the marked link visible when the rail itself scrolls.
      if (link && nav.scrollHeight > nav.clientHeight) {
        const offset =
          link.getBoundingClientRect().top - nav.getBoundingClientRect().top;
        nav.scrollTop += offset - nav.clientHeight / 2;
      }
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    // Also runs once at the start, and again when a web font changes the size.
    const observer = new ResizeObserver(() => {
      if (sections.length > 0) {
        setTrack(
          buildTrack(
            body,
            sections.map(({ link }) => link),
          ),
        );
      }
    });
    observer.observe(body);

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      current?.removeAttribute("aria-current");
    };
  }, [html]);

  if (!html) return null;

  const span = track?.spans[active];
  const tailStart = span ? Math.max(0, span.start - TAIL) : 0;

  return (
    <nav className="toc" aria-labelledby="toc-heading" ref={navRef}>
      <p className="toc__heading" id="toc-heading">
        {label}
      </p>
      <div className="toc__track">
        {track && (
          <svg className="toc__line" aria-hidden="true">
            <path d={track.d} />
            <path
              className={`toc__snake${span ? " is-visible" : ""}`}
              d={track.d}
              style={{
                strokeDasharray: `${span ? span.end - tailStart : 0}px ${track.total}px`,
                strokeDashoffset: `${-tailStart}px`,
              }}
            />
          </svg>
        )}
        <div
          className="toc__body"
          ref={bodyRef}
          dangerouslySetInnerHTML={{
            __html: html.replace(LEADING_EMOJI, ">"),
          }}
        />
      </div>
    </nav>
  );
}
