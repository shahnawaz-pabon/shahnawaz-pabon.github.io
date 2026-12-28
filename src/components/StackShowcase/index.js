import React, { useState } from "react";

import StackLayers from "../StackLayers";
import "./stack-showcase.css";

/**
 * The home page's technology section: a still word cloud on a full-width soft
 * band.
 *
 * `words` comes from `stackCloud()`, which sizes each technology by how many
 * roles and projects mention it. The area buttons highlight a group by fading
 * the rest; no word is ever removed, so the layout does not move.
 */
export default function StackShowcase({ words, groups }) {
  const [area, setArea] = useState(null);
  const active = groups.find((group) => group.title === area);

  return (
    <section className="stack" aria-labelledby="stack-heading">
      <div className="stack__inner">
        <div className="stack__intro">
          <div>
            <p className="stack__eyebrow">Tech stack</p>
            <h2 className="stack__title" id="stack-heading">
              {words.length} technologies I build and experiment with
            </h2>
            <p className="stack__lede">
              From Spring Boot and FastAPI backends to geospatial platforms,
              mobile apps, Kubernetes security and machine learning — used
              across jobs, research, studies and side projects.
            </p>
          </div>
          <StackLayers />
        </div>

        <div
          className="stack__areas"
          role="group"
          aria-label="Highlight technologies by area"
        >
          <button
            type="button"
            className={`chip${area ? "" : " chip--active"}`}
            aria-pressed={!area}
            onClick={() => setArea(null)}
          >
            All
          </button>
          {groups.map(({ title }) => (
            <button
              key={title}
              type="button"
              className={`chip${area === title ? " chip--active" : ""}`}
              aria-pressed={area === title}
              onClick={() =>
                setArea((current) => (current === title ? null : title))
              }
            >
              {title}
            </button>
          ))}
        </div>

        <ul className="stack__cloud">
          {words.map((word) => (
            <li
              key={word.name}
              className={`stack__word stack__word--${word.size}${
                area && !word.areas.includes(area) ? " is-faded" : ""
              }`}
            >
              {word.name}
              {area && word.areas.includes(area) && (
                <span className="visually-hidden"> (in {area})</span>
              )}
            </li>
          ))}
        </ul>

        <p className="stack__note" aria-live="polite">
          {active
            ? active.blurb
            : "The larger the word, the more of my roles and projects mention it."}
        </p>
      </div>
    </section>
  );
}
