import React from "react";

import CommitGraph from "../components/CommitGraph";
import Seo from "../components/Seo";
import config from "../data/config";
import experience, { totals } from "../data/experience";
import "../styles/experience.css";

/**
 * One row of the timeline. Work and education entries have different fields but
 * the same shape on screen, so both map onto this.
 *
 * `points` and `chips` only render when non-empty, which is how the same
 * component serves a role with three bullet points and a degree with none.
 */
function TimelineEntry({
  period,
  title,
  subtitle,
  subtitleUrl,
  meta,
  note,
  points,
  groups,
  also,
  chips,
  current = false,
}) {
  return (
    <li className={`timeline__item reveal${current ? " is-current" : ""}`}>
      <p className="timeline__period">{period}</p>

      <h3 className="timeline__title">
        {title}
        {current && <span className="timeline__now">Now</span>}
      </h3>

      {(subtitle || meta) && (
        <p className="timeline__subtitle">
          {subtitleUrl ? (
            <a href={subtitleUrl} target="_blank" rel="noopener noreferrer">
              {subtitle}
            </a>
          ) : (
            subtitle
          )}
          {meta && <span className="timeline__meta">{meta}</span>}
        </p>
      )}

      {note && <p className="timeline__note">{note}</p>}

      {points?.length > 0 && (
        <ul className="timeline__points">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}

      {groups?.map((group) => (
        <div className="timeline__group" key={group.name}>
          <h4 className="timeline__group-title">{group.name}</h4>
          <ul className="timeline__points">
            {group.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      ))}

      {also && <p className="timeline__also">{also}</p>}

      {chips?.length > 0 && (
        <ul className="timeline__chips">
          {chips.map((chip) => (
            <li className="chip" key={chip}>
              {chip}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

/**
 * Work history and education.
 *
 * Content lives in `src/data/experience.js`; this file only decides how it is
 * laid out, so adding a job or a degree never means touching JSX.
 */
export default function Experience() {
  const { work, education } = experience;

  return (
    <div className="container container--narrow">
      <CommitGraph />

      <div className="section-heading">
        <h1>Experience</h1>
        <p className="experience__intro">
          {totals.years} years of experience ({totals.inGermany} in Germany)
          across backend, geospatial, mobile and security work — most recent
          first.
        </p>
      </div>

      {work?.length > 0 && (
        <>
          <h2 className="experience__heading">Work</h2>
          <ol className="timeline">
            {work.map((entry) => (
              <TimelineEntry
                key={`${entry.role}-${entry.company}`}
                period={entry.period}
                title={entry.role}
                subtitle={entry.company}
                subtitleUrl={entry.companyUrl}
                meta={entry.location}
                note={entry.summary}
                points={entry.highlights}
                groups={entry.projects}
                also={entry.also}
                chips={entry.stack}
                current={entry.current}
              />
            ))}
          </ol>
        </>
      )}

      {education?.length > 0 && (
        <>
          <h2 className="experience__heading">Education</h2>
          <ol className="timeline">
            {education.map((entry) => (
              <TimelineEntry
                key={entry.qualification}
                period={entry.period}
                title={entry.qualification}
                subtitle={entry.institution}
                subtitleUrl={entry.institutionUrl}
                meta={entry.location}
                note={entry.detail}
                chips={entry.focus}
                current={entry.current}
              />
            ))}
          </ol>
        </>
      )}
    </div>
  );
}

export const Head = () => (
  <Seo
    title="Experience"
    pathname="/experience/"
    description={`Work history and education for ${config.author}, a ${config.authorRole}.`}
  />
);
