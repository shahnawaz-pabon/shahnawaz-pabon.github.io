import React from "react";

import "./stack-showcase.css";

/**
 * The home page's technology section: a full-width dark band with two
 * marquee rows of every technology, over a grid of grouped cards.
 *
 * The marquee is decorative and hidden from assistive technology — the cards
 * below list the same technologies as real, grouped content. Each row renders
 * its list twice so the CSS loop (translate by -50%) has no visible seam.
 */
export default function StackShowcase({ groups }) {
  const all = [...new Set(groups.flatMap((group) => group.items))];
  const half = Math.ceil(all.length / 2);
  const rows = [all.slice(0, half), all.slice(half)];

  return (
    <section className="stack" aria-labelledby="stack-heading">
      <div className="stack__inner">
        <p className="stack__eyebrow">Tech stack</p>
        <h2 className="stack__title" id="stack-heading">
          {all.length} technologies, shipped in production and research
        </h2>
        <p className="stack__lede">
          From Spring Boot and FastAPI backends to geospatial platforms, mobile
          apps and Kubernetes security — the tools I have actually delivered
          with.
        </p>
      </div>

      <div className="stack__marquee" aria-hidden="true">
        {rows.map((row, index) => (
          <div
            className={`stack__track${index ? " stack__track--reverse" : ""}`}
            key={row[0]}
          >
            {[...row, ...row].map((item, position) => (
              // eslint-disable-next-line react/no-array-index-key
              <span className="stack__pill" key={`${item}-${position}`}>
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="stack__inner">
        <ul className="stack__grid reveal">
          {groups.map((group) => (
            <li className="stack-card" key={group.title}>
              <h3 className="stack-card__title">{group.title}</h3>
              <p className="stack-card__blurb">{group.blurb}</p>
              <ul className="stack-card__items">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
