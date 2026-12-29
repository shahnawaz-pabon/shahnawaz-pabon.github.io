import React, { useState } from "react";
import { withPrefix } from "gatsby";

import { STACK_ICONS } from "../../data/stack";
import "./stack-showcase.css";

/** Every technology once, with the numbers of all the layers it belongs to. */
const toTechnologies = (groups) => {
  const layers = new Map();

  groups.forEach(({ items }, index) => {
    items.forEach((name) => {
      layers.set(name, [...(layers.get(name) ?? []), index + 1]);
    });
  });

  return [...layers].map(([name, numbers]) => ({ name, layers: numbers }));
};

const layerColor = (number) => ({ "--layer": `var(--layer-${number})` });

/** One slab of the stack, seen from above at an angle. */
function Slab() {
  return (
    <svg className="stack__slab" viewBox="0 0 168 92" aria-hidden="true">
      {/* Hides the slab underneath when this one is faded. */}
      <path className="stack__slab-back" d="M84 4 162 40v12L84 88 6 52V40Z" />
      <g>
        <path className="stack__slab-left" d="M6 40v12l78 36V76Z" />
        <path className="stack__slab-right" d="M162 40v12L84 88V76Z" />
        <path className="stack__slab-top" d="M84 4 162 40 84 76 6 40Z" />
      </g>
    </svg>
  );
}

/**
 * The home page's technology section: the areas drawn as the layers of a stack,
 * beside a wall of technology logos in the colours of those layers.
 *
 * Choosing a layer lifts it out and fades the technologies outside it. No tile
 * is ever removed, so the layout does not move.
 */
export default function StackShowcase({ groups }) {
  const [selected, setSelected] = useState(null);
  const technologies = toTechnologies(groups);
  const active = groups[selected - 1];

  return (
    <section className="stack" aria-labelledby="stack-heading">
      <div className="stack__inner">
        <p className="stack__eyebrow">Tech stack</p>
        <h2 className="stack__title" id="stack-heading">
          {technologies.length} technologies I build and experiment with
        </h2>
        <p className="stack__lede">
          From Spring Boot and FastAPI backends to geospatial platforms, mobile
          apps, Kubernetes security and machine learning — used across jobs,
          research, studies and side projects.
        </p>

        <div className="stack__board">
          <div className="stack__side">
            <div
              className={`stack__layers${selected ? " has-selection" : ""}`}
              role="group"
              aria-label="Highlight technologies by layer"
            >
              {groups.map(({ title, items }, index) => (
                <button
                  key={title}
                  type="button"
                  className="stack__layer"
                  style={{
                    ...layerColor(index + 1),
                    // An upper slab covers the one below it.
                    zIndex: groups.length - index,
                  }}
                  aria-pressed={selected === index + 1}
                  onClick={() =>
                    setSelected((current) =>
                      current === index + 1 ? null : index + 1,
                    )
                  }
                >
                  <Slab />
                  <span className="stack__layer-name">{title}</span>
                  <span className="stack__layer-count">
                    {items.length}
                    <span className="visually-hidden"> technologies</span>
                  </span>
                </button>
              ))}
            </div>

            <p className="stack__note">
              <span aria-live="polite">
                {active ? active.blurb : "Choose a layer to see what is in it."}
              </span>
              {active && (
                <button
                  type="button"
                  className="stack__reset"
                  onClick={() => setSelected(null)}
                >
                  Show all
                </button>
              )}
            </p>
          </div>

          <ul className="stack__tiles">
            {technologies.map(({ name, layers }) => {
              const isIn = layers.includes(selected);

              return (
                <li
                  key={name}
                  className={`stack__tile${
                    selected ? (isIn ? " is-lit" : " is-faded") : ""
                  }`}
                  style={layerColor(isIn ? selected : layers[0])}
                >
                  <svg className="stack__logo" aria-hidden="true">
                    <use
                      href={`${withPrefix("/logos/stack.svg")}#${STACK_ICONS[name]}`}
                    />
                  </svg>
                  {name}
                  {isIn && (
                    <span className="visually-hidden">
                      {" "}
                      (in {active.title})
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
